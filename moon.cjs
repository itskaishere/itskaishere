// Adapted from the portfolio. This is the site's mean lunar cycle estimate.
const SYN=29.530588853, NM0=Date.UTC(2000,0,6,18,14);
function moonPhase(now=Date.now()){const d=(now-NM0)/864e5;return(((d%SYN)+SYN)%SYN)/SYN}
function moon(ph){
 const name=ph<.0339||ph>.9661?'New Moon':ph<.216?'Waxing Crescent':ph<.284?'First Quarter':ph<.466?'Waxing Gibbous':ph<.534?'Full Moon':ph<.716?'Waning Gibbous':ph<.784?'Last Quarter':'Waning Crescent';
 const r=13,c=Math.cos(ph*2*Math.PI),rx=Math.abs(c)*r;
 const path='M0 -13 A13 13 0 0 '+(ph<.5?1:0)+' 0 13 A'+rx+' 13 0 0 '+(ph<.5?(c>0?0:1):(c>0?1:0))+' 0 -13Z';
 return {name,path,percent:Math.round((1-c)*50)+'%'};
}
function refresh(svg,m){
 if(!svg.includes('id="mlitp"')||!svg.includes('id="mname"')||!svg.includes('id="mpc"'))throw Error('Missing moon');
 if(svg.includes('id="mname">'+m.name+'<')&&svg.includes('id="mpc">'+m.percent+'<'))return svg;
 return svg.replace(/id="mlitp" d="[^"]*"/,'id="mlitp" d="'+m.path+'"')
  .replace(/id="mname">[^<]*/,'id="mname">'+m.name)
  .replace(/id="mpc">[^<]*/,'id="mpc">'+m.percent);
}
if(require.main===module){
 const fs=require('node:fs'),m=moon(moonPhase());
 for(const key of ['light','dark']){
  const file='art/curiosity-'+key+'.svg',s=fs.readFileSync(file,'utf8'),next=refresh(s,m);
  if(s!==next)fs.writeFileSync(file,next);
 }
 console.log(m.name,m.percent);
}
module.exports={moon,moonPhase,refresh};
