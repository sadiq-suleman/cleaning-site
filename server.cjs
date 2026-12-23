const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const {business,price}=require('./public/config')
if(fs.existsSync('.env'))process.loadEnvFile('.env')
const env=process.env,port=Number(env.PORT||3000)
const origin=new URL(env.SITE_URL||'http://localhost:'+port).origin
const stripe=env.STRIPE_SECRET_KEY?require('stripe')(env.STRIPE_SECRET_KEY):null
const mail=env.SMTP_URL?require('nodemailer').createTransport(env.SMTP_URL):null
const counts=new Map()
setInterval(()=>counts.clear(),60000).unref()
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp'}
http.createServer(async(req,res)=>{
 function reply(code,value){res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(value))}
 try{
 let url=req.url.split('?')[0]
 if(req.method==='GET'){
 const file=url==='/'?'index.html':url.slice(1)
 const mime=types[path.extname(file)]
 if(!/^[a-z]+\.[a-z]+$/.test(file)||!mime)return reply(404,{})
 const content=await fs.promises.readFile(path.join(__dirname,'public',file))
 res.writeHead(200,{'Content-Type':mime});return res.end(content)
 }
 if(req.method!=='POST'||req.headers['content-type']!=='application/json'||(req.headers.origin&&req.headers.origin!==origin))return reply(403,{})
 const ip=req.socket.remoteAddress
 counts.set(ip,(counts.get(ip)||0)+1)
 if(counts.get(ip)>30)return reply(429,{})
 let body=''
 req.setEncoding('utf8')
 for await(const chunk of req){body+=chunk;if(body.length>12000)return reply(413,{})}
 const data=JSON.parse(body)
 if(url==='/api/contact'){
 let {name,email,message}=data
 if(![name,email,message].every(v=>typeof v==='string'&&v.trim())||name.length>80||message.length>1500||email.length>150||!/^([^\s@,;<>]+)@([^\s@,;<>]+)\.([^\s@,;<>]+)$/.test(email))return reply(400,{})
 if(!mail||!env.MAIL_FROM)return reply(503,{})
 await mail.sendMail({from:env.MAIL_FROM,to:business.email,replyTo:email,subject:'Cleaning enquiry',text:[name,email,message].join('\n')})
 return reply(200,{sent:true})
 }
 if(url==='/api/checkout'){
 const {service,size}=data
 if(service!==0||!Number.isInteger(size)||size<1||size>10000)return reply(400,{})
 const quote=price(service,size)
 if(quote.unit!=='per visit')return reply(400,{})
 if(!stripe)return reply(503,{})
 const session=await stripe.checkout.sessions.create({mode:'payment',payment_method_types:['card'],
 line_items:[{quantity:1,price_data:{currency:'cad',unit_amount:quote.amount*100,product_data:{name:'Sam’s Cleaning — Residential visit ('+size+' sq ft)'}}}],
 metadata:{square_feet:String(size)},success_url:origin+'/thanks.html?session_id={CHECKOUT_SESSION_ID}',cancel_url:origin+'/estimate.html'})
 return reply(200,{url:session.url})
 }
 if(url==='/api/status'&&stripe&&/^cs_(test|live)_[a-zA-Z0-9]+$/.test(data.id)){
 const session=await stripe.checkout.sessions.retrieve(data.id)
 return reply(200,{paid:session.payment_status==='paid'})
 }
 reply(404,{})
 }catch(e){reply(e.code==='ENOENT'?404:e instanceof SyntaxError?400:502,{})}
}).listen(port,()=>console.log(origin))

