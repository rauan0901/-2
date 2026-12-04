import fs from 'node:fs';
for(const p of ['src/hooks/useAdvancedFingerprint.tsx','src/hooks/useDeviceFingerprint.tsx']){
 let s=fs.readFileSync(p,'utf8');s="import { fetchIPInfoSafely } from '@/lib/ipInfo';\n"+s;
 const advanced=p.includes('Advanced');const start=s.indexOf('      const response = await fetch(');const end=s.indexOf('setIpError(null);',start);
 if(start<0||end<0)throw new Error('IP code not found');
 s=s.slice(0,start)+`      if(sessionStorage.getItem('trace-network-consent')!=='1') {setIpError('Внешняя проверка IP отключена. Вы можете разрешить её отдельно.');return;}
      setIpInfo(await fetchIPInfoSafely());
      `+s.slice(end);fs.writeFileSync(p,s);
}
for(const p of ['src/pages/TestResults.tsx','src/pages/Index.tsx']){let s=fs.readFileSync(p,'utf8');s="import NetworkConsent from '@/components/NetworkConsent';\n"+s;if(p.includes('TestResults'))s=s.replace('<ResultInsights data=', '<NetworkConsent/><ResultInsights data=');else s=s.replace('<div className="grid gap-4">','<NetworkConsent/><div className="grid gap-4">');fs.writeFileSync(p,s);}
