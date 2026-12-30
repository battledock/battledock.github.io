/* les 8 angles du marin, peints à part pour que la marche ne fige jamais */
self.window=self;
self.document={createElement:()=>new OffscreenCanvas(1,1)};
importScripts('marin8.js?v=1');
onmessage=async m=>{const{choix,s,liste}=m.data;await Marin8.pret();
  for(const e of liste){try{const im=(await createImageBitmap(peindre8(choix,s,e)));postMessage({e,im},[im])}catch(x){console.error(x)}}};
