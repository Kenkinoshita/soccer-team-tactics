const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..'),t=JSON.parse(fs.readFileSync(path.join(root,'design-tokens.json')));
const {styles}=require('./build-styles.cjs');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.equal(html.match(/<style>([\s\S]*?)<\/style>/)[1],styles(),'Inline CSS is stale: rebuild styles');
const defined=new Set(Object.entries(t).filter(([key])=>key!=='breakpoints').flatMap(([group,values])=>Object.keys(values).map(key=>`--${group}-${key}`)));
for(const name of ['--toolbar-height','--scenario-height','--scene-top'])defined.add(name);
for(const file of ['app.css','board.css']){
 const css=fs.readFileSync(path.join(root,'styles',file),'utf8');
 for(const [,name] of css.matchAll(/var\((--[\w-]+)/g))assert(defined.has(name),'Unknown token '+name);
 for(const [,property,value] of css.matchAll(/(?:^|[;{])\s*(font-size|gap|row-gap|column-gap|padding(?:-[a-z-]+)?|margin(?:-[a-z-]+)?|border-radius|min-height)\s*:\s*([^;}]+)/g)){
  assert(!/(?:\d|\.)+(?:px|rem)\b/.test(value)||value.includes('var('),`${file}: ${property} must use tokens: ${value}`);
 }
 assert(!/font-size\s*:\s*(?:\d|\.)+(?:px|rem)/.test(css),'Raw type size');
 assert(!/background[^;{}]*#[0-9a-f]/i.test(css),'Raw background color');
}
const luminance=hex=>{const rgb=hex.slice(1).match(/../g).slice(0,3).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};
const pairs=[['text','surface'],['text','page'],['muted','surface'],['muted','page'],['brand','brand-soft'],['surface','brand'],['media-text','media-control'],['media-muted','media'],['warning-text','warning-bg']];
const ratios=pairs.map(([fg,bg])=>{const a=luminance(t.color[fg]),b=luminance(t.color[bg]),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);assert(ratio>=4.5,`${fg}/${bg}: ${ratio}`);return {fg,bg,ratio:Number(ratio.toFixed(2))};});
for(const key of ['control','touch'])assert(parseFloat(t.size[key])*16>=44,'Control target too small');
assert(parseFloat(t.font.small)*16>=14);assert(parseFloat(t.font.body)*16>=16);
assert(t.breakpoints['small-max']<t.breakpoints['medium-max']);assert(t.breakpoints['large-min']>t.breakpoints['medium-max']);
assert(fs.readFileSync(path.join(root,'DESIGN.md'),'utf8').includes('Fluent 2'));
console.log(JSON.stringify({status:'pass',tokenReferences:'resolved',spacing:'tokenized',contrast:ratios,controls:'44px or more',browserReview:'required separately'},null,2));
