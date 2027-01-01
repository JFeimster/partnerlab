const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),preview=path.join(root,'preview');
const tools=JSON.parse(fs.readFileSync(path.join(root,'registry/tools.json'),'utf8'));
const routes=['','tools','collections/pluginlab','studio','resources',...['discover','design','build','validate','distribute'].map(x=>'studio/'+x),...tools.flatMap(t=>['tools','embed','widget','print'].map(m=>m+'/'+t.slug))];
if(tools.length!==12||new Set(tools.map(t=>t.slug)).size!==12||tools.some(t=>t.status!=='planned'))throw new Error('Unexpected planned catalog');
for(const route of routes){const file=path.join(preview,route,'index.html'),html=fs.readFileSync(file,'utf8');for(const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)){const u=match[1];if(/^https?:/.test(u))continue;if(!fs.existsSync(path.resolve(path.dirname(file),u.split('?')[0])))throw new Error('Missing local link '+route+' '+u);}}
console.log('PASS: '+routes.length+' generated design routes; planned catalog and local links');
