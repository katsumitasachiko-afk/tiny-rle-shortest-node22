f=require('fs'),[i]=f.readdirSync('/input'),
f.writeFileSync('/output/'+i.replace(/in$/,'out'),f.readFileSync('/input/'+i,'utf8').replace(/^\d+\n|([A-Z])\1*/g,(m,a)=>a?m.length+a:''));
