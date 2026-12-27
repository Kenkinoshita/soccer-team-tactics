const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
function styles(){
 const tokens=JSON.parse(fs.readFileSync(path.join(root,'design-tokens.json'),'utf8'));
 const declarations=Object.entries(tokens).filter(([group])=>group!=='breakpoints').flatMap(([group,values])=>Object.entries(values).map(([key,value])=>`  --${group}-${key}: ${value};`));
 const generated=`/* Generated from design-tokens.json. Do not edit. */\n:root {\n${declarations.join('\n')}\n}\n`;
 fs.mkdirSync(path.join(root,'styles'),{recursive:true});
 fs.writeFileSync(path.join(root,'styles/design-tokens.css'),generated);
 const resolve=source=>source.replace(/\$bp-([a-z-]+)/g,(_,name)=>{if(tokens.breakpoints[name]===undefined)throw Error('Unknown breakpoint '+name);return tokens.breakpoints[name]+'px';});
 return generated+'\n'+['app.css','board.css'].map(file=>resolve(fs.readFileSync(path.join(root,'styles',file),'utf8'))).join('\n');
}
if(require.main===module){
 const target=path.join(root,'index.html'),html=fs.readFileSync(target,'utf8');
 if(!/<style>[\s\S]*?<\/style>/.test(html))throw Error('Missing inline stylesheet');
 fs.writeFileSync(target,html.replace(/<style>[\s\S]*?<\/style>/,()=>'<style>'+styles()+'</style>'));
 console.log('Built unified tokens and inline styles. Content and media were retained.');
}
module.exports={styles};
