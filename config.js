const business = {
  staticSite:true,
  sqftPerHour:[400,1000,250],
  minimumHours:[2,2,3],
  email:'info@samscleaning.ca', phone:'(416) 555-0123',
  areas:['Brampton','Mississauga','Toronto','Richmond Hill','Etobicoke','Caledon','Vaughan','Newmarket'],
  brampton:['Downtown Brampton','Bramalea','Springdale','Mount Pleasant','Heart Lake','Credit Valley','Fletcher’s Meadow','Brampton East'],
  // Upper square footage, residential flat fee, hourly rate per cleaner
  tiers:[[1000,169,50],[1500,219,52],[2000,275,55],[2500,335,57],[3000,395,60],[5000,null,62],[10000,null,65]],
  services:['Residential cleaning','Office cleaning','Move-in/out cleaning']
}
function price(service,size){
 if(!Number.isInteger(service)||!business.services[service]||!Number.isInteger(size)||size<1||size>10000)throw Error('Invalid estimate')
 const [,flat,hour]=business.tiers.find(row=>size<=row[0])
 return service===0&&flat?{amount:flat,unit:'per visit'}:{amount:hour,unit:'per cleaner-hour'}
}
if(typeof module!=='undefined')module.exports={business,price}
