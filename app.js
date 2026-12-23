const page=document.body.id, b=business
const icons=[
'M3 10 12 3 21 10 M5 9V21H19V9 M10 21V14H14V21',
'M3 21H21 M5 21V3H15V21 M15 10H20V21 M8 7H9 M11 7H12 M8 11H9 M11 11H12 M8 15H9 M11 15H12',
'M2 7 12 2 22 7V17L12 22 2 17Z M2 7 12 12 22 7 M12 12V22 M7 4.5 17 9.5V14',
'M3 12H21 M15 6 21 12 15 18',
'M12 22Q4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22 M15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9']
const icon=i=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[i]}"/></svg>`
const logo='<a class="logo" href="index.html">Sam’s<sup>✦</sup><small>CLEANING</small></a>'
const estimate='<a class="btn" href="estimate.html">Get a free estimate '+icon(3)+'</a>'
const contact='<a href="contact.html" class="btn">Contact us '+icon(3)+'</a>'
const links=['Home','Services','Service areas','Contact Us'].map((label,i)=>{let id=['index','services','areas','contact'][i];return `<a ${page===id?'aria-current="page"':''} href="${id}.html">${label}</a>`}).join('')
const dropdown='<div class="dropdown"><button aria-expanded="false" aria-controls="choices" class="trigger '+(page==='services'?'active':'')+'">Services</button><div id="choices"><a href="services.html">All services '+icon(3)+'</a>'+b.services.map((s,i)=>'<a href="services.html#s'+i+'">'+icon(i)+s+'</a>').join('')+'</div></div>'
const navigation=links.replace(/<a [^>]*href="services.html">Services<\/a>/,dropdown)
const intro=(label,title,desc)=>`<section class="intro"><div class="tag">${label}</div><h1>${title}</h1><p>${desc}</p></section>`
const rooms=[
{'Kitchen':'Wipe counters, backsplash, cabinet fronts and appliance exteriors. Scrub the sink and polish the faucet.','Bathrooms':'Clean toilets, tubs, showers and sinks. Polish mirrors and mop floors.','Bedrooms':'Dust furniture, make beds with supplied linens and vacuum under accessible edges.','Living & dining rooms':'Dust shelves and tables, wipe switches and vacuum rugs.','Entrances & halls':'Wipe handles, vacuum stairs and mop hard floors.'},
{'Reception & waiting areas':'Dust counters and seating, clean glass doors and vacuum entry mats.','Workstations':'Wipe clear desks and chair arms, empty bins and vacuum around desks. Papers and electronics stay in place.','Meeting rooms':'Clean tables, wipe handles and vacuum or mop floors.','Staff kitchen':'Clean counters, sinks and appliance fronts. Wipe tables and remove rubbish.','Washrooms':'Clean fixtures, toilets and mirrors. Mop and refill client-supplied soap and paper.'},
{'Empty kitchen':'Wipe inside empty cabinets and drawers, degrease counters and clean inside the empty fridge and cool oven.','Bathrooms':'Descale taps and shower glass, scrub toilets and tubs, and wipe inside empty vanities.','Bedrooms & closets':'Clean closet shelves, doors, baseboards and floors.','Living areas':'Dust ledges, wipe switches and baseboards, vacuum carpets and mop hard floors.','Halls & laundry':'Wipe railings, accessible appliance exteriors and shelving. Clean floors behind open doors.'}]
const summaries=['Regular care for kitchens, bathrooms, bedrooms and shared spaces.','Clean desks, meeting rooms and break areas for your team.','A thorough clean of empty rooms, cupboards and appliances.']
const cards=b.services.map((s,i)=>`<a class="card" href="services.html#s${i}"><span class="round">${icon(i)}</span><h3>${s}</h3><p>${summaries[i]}</p><strong>View checklist ${icon(3)}</strong></a>`).join('')
const info=`<p><a href="mailto:${b.email}">${b.email}</a><br><a href="tel:${b.phone.replace(/\D/g,'')}">${b.phone}</a></p>`
const query=new URLSearchParams(location.search)
const pages={
index:`<section class="hero"><div class="photo"></div><div class="copy"><div class="tag">${icon(4)} Greater Toronto Area</div><h1>Meticulous care.<br><em>Reliable service.</em></h1><p>Professional home, office and move-in/out cleaning across the GTA, tailored to your space and schedule.</p><div class="actions">${estimate}<a class="more" href="services.html">Explore services ${icon(3)}</a></div></div><span class="spark">✦</span></section>
<section class="wrap center"><div class="tag">Our services</div><h2>Cleaning for every space</h2><div class="grid">${cards}</div></section>`,
services:intro('Our services','What’s included','Explore the room-by-room checklist for your space.')+`<section class="wrap">${b.services.map((s,i)=>`<article id="s${i}"><div><span class="round">${icon(i)}</span><h2>${s}</h2><p>${i?'Hourly pricing based on floor area.':'Flat rates up to 3,000 sq ft. Larger homes are billed hourly.'}</p><a class="btn" href="estimate.html?service=${i}">Estimate my cleaning ${icon(3)}</a></div><div>${Object.entries(rooms[i]).map(([name,d])=>`<details open><summary>${name}</summary><p>${d}</p></details>`).join('')}</div></article>`).join('')}</section>`,
areas:intro('Service areas','Where we clean','Select a region on the map or choose a location from the list.')+`<section class="wrap center"><div id="coverage"></div><details><summary>Brampton neighbourhoods</summary><p>${b.brampton.join(" · ")}</p></details><p>Outside these areas? Send us your postal code to check availability.</p>${contact}</section>`,
contact:intro('Contact','Get in touch','Tell us about your space and your preferred cleaning date.')+`<section class="wrap split"><div><h2>Sam’s Cleaning</h2>Serving the Greater Toronto Area<br><a href="areas.html"><strong>View service areas ${icon(3)}</strong></a>${info}</div><form><label>Your name<input name="name" required maxlength="80" pattern=".*\\S.*"></label><label>Email address<input name="email" required type="email" maxlength="150"></label><label>Message<textarea required name="message" maxlength="1500" rows="6"></textarea></label><button class="btn">Send message ${icon(3)}</button><p role="status">If direct delivery is unavailable, we’ll open your email app for you to send.</p></form></section>`,
estimate:intro('Free estimate','Plan your clean','Choose a service and enter the total floor area for an instant rate in CAD.')+`<section class="wrap split"><form><label>Service<select>${b.services.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select></label><label>Floor area (sq ft)<input type="number" required min="1" max="10000" value="1500"></label><div id="rate"></div><p role="status"></p></form><div><h2>Rates by size</h2><table><thead><tr><th>Sq ft</th><th>Home / visit</th><th>Hourly*</th></tr></thead><tbody>${b.tiers.map(([n,f,h],i)=>`<tr><td>${i?b.tiers[i-1][0]+1:1}–${n}</td><td>${f?'$'+f:'Hourly'}</td><td>$${h}</td></tr>`).join('')}</tbody></table><p>*Per cleaner for offices, moves and homes over 3,000 sq ft. Two cleaners for two hours count as four cleaner-hours. Contact us for spaces over 10,000 sq ft.</p></div></section>`,
thanks:intro('Stripe Checkout','Payment status','Checking your payment…')+'<section class="wrap center">'+contact+'</section>'}
document.body.innerHTML=`<header>${logo}<nav aria-label="Main">${navigation}</nav>${estimate}</header><main>${pages[page]}</main><footer>${logo}<div>${links}</div>${info}</footer>`
const $=s=>document.querySelector(s), statusBox=$('[role=status]')
const trigger=$('.trigger'), drop=$('.dropdown')
function toggle(open){trigger.setAttribute('aria-expanded',String(open))}
let hoverOpened=false
trigger.onclick=()=>{toggle(hoverOpened||trigger.getAttribute('aria-expanded')!=='true');hoverOpened=false}
drop.onpointerenter=e=>{if(e.pointerType==='mouse'&&trigger.getAttribute('aria-expanded')==='false'){hoverOpened=true;toggle(true)}}
drop.onpointerleave=e=>{if(e.pointerType==='mouse'&&!$('#choices').contains(document.activeElement))toggle(false)}
document.addEventListener('click',e=>{if(!drop.contains(e.target)||e.target.closest('a'))toggle(false)})
document.addEventListener('focusin',e=>{if(!drop.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&trigger.getAttribute('aria-expanded')==='true'){toggle(false);trigger.focus()}})
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('shown');observer.unobserve(target)}
}))
document.querySelectorAll('.card,article,.places span,.split>*,footer,.wrap.center>h2').forEach((el,i)=>{
 el.classList.add('reveal');el.style.setProperty('--delay',(i%3)*55+'ms');observer.observe(el)
})
if(/^#s[012]$/.test(location.hash))$(location.hash)?.scrollIntoView()
async function api(route,data){
 if(b.staticSite)throw Error()
 const result=await fetch('/api/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 if(!result.ok)throw Error()
 return result.json()
}
if(page==='estimate'){
 const select=$('select'),size=$('input'),rate=$('#rate')
 select.value=['1','2'].includes(query.get('service'))?query.get('service'):'0'
 function update(){
 statusBox.textContent=''
 if(!size.checkValidity()){rate.textContent='Enter a whole number from 1 to 10,000.';return}
 const {amount,unit}=price(+select.value,+size.value)
 const service=+select.value
 const hours=Math.max(b.minimumHours[service],Math.ceil(2*size.value/b.sqftPerHour[service])/2)
 const flat=unit==='per visit'
 const total=flat?amount:amount*hours
 const money=total.toLocaleString('en-CA',{minimumFractionDigits:Number.isInteger(total)?0:2})
 rate.innerHTML=`<h2>$${money} <small>${flat?'per visit':'estimated total'}</small></h2>${flat?'<p>Contact us to confirm your cleaning date.</p>':`<strong>${hours} cleaner-hours × $${amount}/hour</strong><p>About ${hours} hours for one cleaner. We estimate ${b.sqftPerHour[service]} sq ft per hour, rounding up to half hours with a ${b.minimumHours[service]}-hour minimum. Layout and condition can change the final cost.</p>`}<div class="actions"><a class="btn" href="contact.html?service=${service}&size=${size.value}">Request a date</a>${flat&&!b.staticSite?'<button class="btn">Pay with Stripe</button>':''}</div>`
 }
 $('form').oninput=update;update()
 $('form').onsubmit=async e=>{e.preventDefault();const btn=$('form button');if(!btn)return;btn.disabled=true
 try{location.assign((await api('checkout',{service:+select.value,size:+size.value})).url)}catch{statusBox.textContent='Online payment is unavailable. Contact us to arrange payment.';btn.disabled=false}}
}
if(page==='contact'){
 if(b.staticSite){$('form button').textContent='Open email draft';statusBox.textContent='Review and send your message in your email app.'}
 if(b.areas.includes(query.get('area'))) $('textarea').value='I’d like to arrange cleaning in '+query.get('area')+'. '
 if(b.services[+query.get('service')]&&query.has('size'))$('textarea').value='I’d like to arrange '+b.services[+query.get('service')]+' for '+query.get('size')+' sq ft. My preferred date is '
 $('form').onsubmit=async e=>{e.preventDefault();let form=e.target,data=Object.fromEntries(new FormData(form)),btn=$('form button')
 if(!data.message.trim()){statusBox.textContent='Please add a message.';return}
 btn.disabled=true
 try{await api('contact',data);statusBox.textContent='Thanks! Your message was sent.';form.reset()}catch{
 statusBox.textContent='Send the draft in your email app, or copy your message to '+b.email+'.'
 location.href='mailto:'+b.email+'?subject=Cleaning%20enquiry&body='+encodeURIComponent(data.message+'\n'+data.name+'\n'+data.email)}
 btn.disabled=false}
}
if(page==='thanks')api('status',{id:query.get('session_id')}).then(r=>{$('main p').textContent=r.paid?'Payment received. Thank you! Contact us with any scheduling questions.':'Payment is still unconfirmed. Contact us before retrying.'}).catch(()=>$('main p').textContent='We could not verify payment. Contact us before retrying.')


if(page==='areas'){
 const pins=[[279,405],[344,521],[557,392],[513,217],[421,448],[171,271],[414,284],[489,71]]
 const back=Object.entries(boundaries).filter(([name])=>!b.areas.includes(name)).map(([,path])=>`<path class="land" d="${path}"/>`).join('')
 const shapes=b.areas.map((name,i)=>`<path class="zone" data-area="${i}" d="${boundaries[name]}"><title>${name}</title></path>`).join('')
 const dots=pins.map(([x,y],i)=>`<g transform="translate(${x+22} ${y})" data-area="${i}"><circle r="23"/><text y="8">${i+1}</text><title>${b.areas[i]}</title></g>`).join('')
 $('#coverage').innerHTML=`<div><svg class="atlas" viewBox="0 0 840 680" role="img" aria-label="Greater Toronto Area coverage map. Numbered regions correspond to the location buttons.">${back}<text x="620" y="575" class="lake">Lake Ontario</text>${shapes}${dots}</svg>
 <div class="credit">Approximate boundaries · Contains information licensed under the <a href="https://www.ontario.ca/page/open-government-licence-ontario">Open Government Licence – Ontario</a> and the <a href="https://open.toronto.ca/open-data-licence/">Open Government Licence – Toronto</a>.</div></div>
 <div class="selector"><div class="tag">Service areas</div><h2 aria-live="polite">All locations</h2>
 <div class="locations">${b.areas.map((name,i)=>`<button data-area="${i}" aria-pressed="false"><span>${i+1}</span>${name}</button>`).join('')}</div>
 <p id="availability">Residential, office and move-in/out cleaning is available in all eight areas.</p><a id="ask" class="btn" href="contact.html">Ask about availability ${icon(3)}</a></div>`
 const items=[...document.querySelectorAll('[data-area]')]
 let chosen=null
 function highlight(id){items.forEach(el=>el.classList.toggle('lit',el.dataset.area===id))}
 items.forEach(el=>{
 const id=el.dataset.area
 el.onpointerenter=e=>{if(e.pointerType==='mouse')highlight(id)}
 el.onpointerleave=()=>highlight(chosen)
 el.onclick=()=>{
 chosen=chosen===id?null:id
 highlight(chosen)
 const name=b.areas[chosen]
 $('.selector h2').textContent=name||'All locations'
 $('#availability').textContent=name?'We offer residential, office and move-in/out cleaning in '+name+'.':'Residential, office and move-in/out cleaning is available in all eight areas.'
 $('#ask').href='contact.html'+(name?'?area='+encodeURIComponent(name):'')
 document.querySelectorAll('.locations button').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.area===chosen))
 }
 })
}


