import http from "node:http";
import{readFile}from"node:fs/promises";
import{join,extname,dirname}from"node:path";
import{fileURLToPath}from"node:url";
const root=join(dirname(fileURLToPath(import.meta.url)),"..","game");
const types={".html":"text/html",".js":"text/javascript"};
const srv=http.createServer(async(req,res)=>{
 const path=req.url.split("?")[0]==="/"?"/index.html":req.url.split("?")[0];
 try{const body=await readFile(join(root,path));
  res.writeHead(200,{"content-type":types[extname(path)]||"application/octet-stream"});res.end(body);}
 catch{res.writeHead(404);res.end();}});
await new Promise(r=>srv.listen(0,r));
const port=srv.address().port;
const exe="/home/hatch/chrome-headless-shell/chrome-headless-shell-linux64/chrome-headless-shell";
const pw=await import("playwright-core");
const browser=await pw.chromium.launch({executablePath:exe,args:["--no-sandbox"]});
const page=await browser.newPage({viewport:{width:1280,height:800}});
page.on("pageerror",e=>console.log("PAGEERROR",e.message));
for(const[name,shot]of[["1-cover.jpg","cover"],["2-title.jpg","title"],["3-relic.jpg","relic"],["4-victory.jpg","victory"]]){
 await page.goto(`http://127.0.0.1:${port}/?shot=${shot}`);
 await page.waitForTimeout(1800);
 await page.screenshot({path:join(root,"..","screenshots",name),type:"jpeg",quality:70});
 console.log(name,"ok");}
await browser.close();srv.close();
