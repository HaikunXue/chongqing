const fs=require('node:fs'),{execFileSync}=require('node:child_process');
const source=fs.readFileSync('index.html','utf8'), pattern=/^const embeddedWeather=(\{.*\});$/m;
const records={},now=Date.now(),today=inChina(now);
mergeWeather(records,JSON.parse(source.match(pattern)[1]),now);
if(fs.existsSync('forecast-cache.json')){
 try{mergeWeather(records,JSON.parse(fs.readFileSync('forecast-cache.json','utf8')),now)}
 catch{console.warn('::warning::上次预报不可用，改用页面内的备份。')}
}
if(today>='2026-12-24'&&today<=lastDay){
 try{
  const reply=execFileSync('curl',['--fail','--silent','--show-error','--max-time','15','--retry','2',forecastURL],{encoding:'utf8',timeout:60000});
  const newest=unpackWeather(JSON.parse(reply),now);
  if(!Object.keys(newest).length)throw Error('预报日期不符');
  mergeWeather(records,newest,now);
  console.log('本次更新的天气记录数',Object.keys(newest).length);
 }catch{console.warn('::warning::天气更新失败，沿用已有预报。')}
}
if(Object.keys(records).length!==17)throw Error('天气数据不完整');
const json=JSON.stringify(records);
fs.writeFileSync('forecast-cache.json',json);
fs.mkdirSync('public',{recursive:true});
fs.writeFileSync('public/index.html',source.replace(pattern,'const embeddedWeather='+json+';'));

// 只发布手记里入选的 60 张 WebP，网站按需加载。
const pictures=JSON.parse(fs.readFileSync('photos.json','utf8'));
fs.mkdirSync('public/photos',{recursive:true});
for(let i=1;i<=60;i++){
 const name=String(i).padStart(2,'0')+'.webp';
 const bytes=Buffer.from(pictures[name],'base64');
 if(bytes.toString('ascii',8,12)!=='WEBP') throw Error(name);
 fs.writeFileSync('public/photos/'+name,bytes);
}

fs.copyFileSync('magazine.html', 'public/magazine.html');
