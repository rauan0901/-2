import fs from 'node:fs';let p='src/utils/fingerprinting.ts',s=fs.readFileSync(p,'utf8');const a=s.indexOf('export async function detectAdBlocker()'),b=s.indexOf('/**',a);s=s.slice(0,a)+`export async function detectAdBlocker(): Promise<boolean> {
 const bait=document.createElement('div');bait.className='adsbox ad-banner';bait.style.cssText='position:absolute;left:-10000px;width:10px;height:10px;';document.body.appendChild(bait);
 try{return getComputedStyle(bait).display==='none'||bait.offsetHeight===0;}finally{bait.remove();}
}

`+s.slice(b);fs.writeFileSync(p,s);
