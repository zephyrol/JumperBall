// Regenerate the difficulty chart (standalone HTML, no network needed) into the repo folder.
const fs=require('fs');const conv=a=>JSON.stringify(a.map(r=>({n:r.niveau,d:r.difficulte,type:r.type,o:r.origine,note:r.note})));
const html=fs.readFileSync('chart_template.html','utf8').replace('__BASE__',()=>conv(require('./dash/base.json'))).replace('__CAMPAIGN__',()=>conv(require('./dash/difficulte.json'))).replace('__DATE__',new Date().toISOString().slice(0,10));
const out=require('path').resolve(__dirname,'../..').replace(/\\/g,'/')+'/difficulty-chart.html';fs.writeFileSync(out,html);console.log(out,html.length,'bytes');
