const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');
const path=require('path'), TH=path.join(__dirname,'node_modules','three');
process.chdir(__dirname);
const T=JSON.parse(fs.readFileSync('T.json')), END=T[11].end+2.6, N=Math.round(END*30);
const pcm=cp.execSync('ffmpeg -loglevel error -i voz.wav -ac 1 -ar 12000 -f f32le -',{maxBuffer:1e8});
const a=new Float32Array(pcm.buffer,pcm.byteOffset,pcm.length/4);
const amp=Array.from({length:N},(_,n)=>{let s=0,c=0;for(let k=n*400;k<(n+1)*400&&k<a.length;k++){s+=a[k]*a[k];c++}return c?Math.min(1,Math.sqrt(s/c)*4):0});
const only=process.argv.slice(2).map(Number);
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:720,height:1280}});let bad=0;p.on('pageerror',e=>{console.log(e.message);bad=1});
await p.route('http://local/**',r=>{const u=new URL(r.request().url()).pathname;const f=u.startsWith('/three/')?TH+u.slice(6):__dirname+u;r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'text/javascript':'text/html'})});
await p.goto('http://local/full2d.html');await p.waitForFunction('window.done',null,{timeout:60000});
await p.evaluate(([T,E,A])=>window.setup(T,E,A),[T,END,amp]);
fs.mkdirSync('fr',{recursive:true});
for(const n of (only.length?only.map(s=>Math.round(s*30)):[...Array(N).keys()])){const u=await p.evaluate(n=>window.frame(n),n);fs.writeFileSync(`fr/${only.length?'s':''}${String(n).padStart(5,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'));}
if(!only.length&&!bad)cp.execSync('ffmpeg -y -loglevel error -framerate 30 -i fr/%05d.jpg -i voz.wav -map 0:v -map 1:a -af apad -shortest -vf scale=1080:1920:flags=lanczos -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k organizar_tu_dia.mp4',{stdio:'inherit'});
console.log('frames',only.length||N,'end',END,bad?'ERRORS':'');await b.close();})();
