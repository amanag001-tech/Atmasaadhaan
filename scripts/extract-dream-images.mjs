import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';
const dir='public/images/dream-project/';
const archive=dir+'AtmaSaadhaan_Approved_Images_Upload.zip';
if(existsSync(archive)){
 const b=readFileSync(archive); let end=b.length-22;
 while(end>=Math.max(0,b.length-65557)&&b.readUInt32LE(end)!==0x06054b50)end--;
 if(end<0||b.readUInt32LE(end)!==0x06054b50)throw Error('Invalid campus ZIP');
 let pos=b.readUInt32LE(end+16), count=b.readUInt16LE(end+10);
 const seen=new Set();
 for(let i=0;i<count;i++){
 if(b.readUInt32LE(pos)!==0x02014b50)throw Error('Invalid ZIP directory');
 const method=b.readUInt16LE(pos+10), size=b.readUInt32LE(pos+20), rawSize=b.readUInt32LE(pos+24), n=b.readUInt16LE(pos+28), x=b.readUInt16LE(pos+30), c=b.readUInt16LE(pos+32), off=b.readUInt32LE(pos+42);
 const name=b.subarray(pos+46,pos+46+n).toString().split('/').pop();pos+=46+n+x+c;
 if(!/^(hero|zone-(?:[1-9]|1[0-9]|20)-1)\.jpg$/.test(name))continue;
 if(rawSize>15000000||b.readUInt32LE(off)!==0x04034b50)throw Error('Invalid image entry');
 const start=off+30+b.readUInt16LE(off+26)+b.readUInt16LE(off+28);
 const data=method===0?b.subarray(start,start+size):method===8?inflateRawSync(b.subarray(start,start+size),{maxOutputLength:15000000}):null;
 if(!data||data.length!==rawSize||data[0]!==255||data[1]!==216)throw Error('Invalid JPEG '+name);
 writeFileSync(dir+name,data);seen.add(name);
 }
 if(seen.size!==21)throw Error('Expected 21 campus images, found '+seen.size);
 console.log('Extracted 21 Dream Project JPEG images');
}
