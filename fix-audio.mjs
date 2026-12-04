import fs from 'node:fs';const p='src/utils/fingerprinting.ts';let s=fs.readFileSync(p,'utf8');const start=s.indexOf('export function getAudioFingerprint()');const end=s.indexOf('/**',start);s=s.slice(0,start)+`export async function getAudioFingerprint(): Promise<{hash:string;value:number}> {
 if (!window.OfflineAudioContext) return {hash:'not-supported',value:0};
 const context = new OfflineAudioContext(1, 4410, 44100);
 const oscillator = context.createOscillator(); const compressor = context.createDynamicsCompressor();
 oscillator.type='triangle'; oscillator.frequency.value=10000; oscillator.connect(compressor);compressor.connect(context.destination);oscillator.start();
 let timer: ReturnType<typeof setTimeout>;
 try {
  const buffer = await Promise.race([context.startRendering(),new Promise<null>(resolve=>{timer=setTimeout(()=>resolve(null),3000)})]);
  if(!buffer) return {hash:'not-supported',value:0};
  const value=buffer.getChannelData(0).reduce((sum,v)=>sum+Math.abs(v),0);
  return {hash:simpleHash(value.toString()),value};
 } catch {return {hash:'error',value:0};}
 finally {clearTimeout(timer!);oscillator.disconnect();compressor.disconnect();}
}

`+s.slice(end);fs.writeFileSync(p,s);
