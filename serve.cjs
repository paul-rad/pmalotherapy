const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const types={svg:'image/svg+xml',html:'text/html',css:'text/css',png:'image/png',jpg:'image/jpeg',ttf:'font/ttf'};
http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html';
 const type=types[path.extname(name).slice(1)];
 if(!type||!/^(images\/)?[\w.-]+$/.test(name))return res.writeHead(404).end();
 fs.readFile(path.join(__dirname,name),(err,data)=>err?res.writeHead(404).end():res.writeHead(200,{'Content-Type':type}).end(data));
}).listen(8050,'127.0.0.1');
