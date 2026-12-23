const fs=require('fs')
for(const [id,title] of Object.entries({index:'Home',services:'Services',areas:'Service areas',contact:'Contact',estimate:'Free estimate',thanks:'Payment status'})){
 fs.writeFileSync('public/'+id+'.html',`<!doctype html>
<html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | Sam’s Cleaning • Greater Toronto Area</title><meta name="description" content="Residential, office and move-in or move-out cleaning in Brampton, Mississauga, Toronto, Richmond Hill, Etobicoke, Caledon, Vaughan and Newmarket. Explore room checklists and get a free estimate.">
<link rel="stylesheet" href="style.css"><script defer src="config.js"></script>${id==="areas"?'<script defer src="boundaries.js"></script>':""}<script defer src="app.js"></script></head><body id="${id}"></body></html>`)
}
