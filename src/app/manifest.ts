import type { MetadataRoute } from 'next';

export default function manifest():MetadataRoute.Manifest {
  return {
    id:'/',name:'Cremoso · Operações',short_name:'Cremoso',description:'Pedidos, recebimentos e estoque entre unidades.',
    lang:'pt-BR',start_url:'/',scope:'/',display:'standalone',background_color:'#f6f8fc',theme_color:'#10145e',
    icons:[
      {src:'/icons/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},
      {src:'/icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'},
      {src:'/icons/icon-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'},
    ],
  };
}
