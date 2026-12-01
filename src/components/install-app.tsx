'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Download, Share, X } from 'lucide-react';

type InstallPrompt = Event & { prompt: ()=>Promise<void>; userChoice: Promise<{outcome:'accepted'|'dismissed'}> };
const InstallContext=createContext({installed:false,install:async()=>{}});

export function AppInstallProvider({children}:{children:ReactNode}) {
  const [event,setEvent]=useState<InstallPrompt|null>(null); const [installed,setInstalled]=useState(false);
  const [instructions,setInstructions]=useState(false); const [ios,setIos]=useState(false);
  useEffect(()=>{
    const standalone=window.matchMedia('(display-mode: standalone)');
    const isStandalone=()=>setInstalled(standalone.matches||Boolean((navigator as Navigator&{standalone?:boolean}).standalone));
    isStandalone();standalone.addEventListener('change',isStandalone);
    setIos(/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
    const before=(e:Event)=>{e.preventDefault();setEvent(e as InstallPrompt);};
    const after=()=>{setInstalled(true);setEvent(null);setInstructions(false);};
    window.addEventListener('beforeinstallprompt',before);window.addEventListener('appinstalled',after);
    if('serviceWorker' in navigator&&window.isSecureContext) navigator.serviceWorker.register('/sw.js').catch(()=>{});
    return ()=>{standalone.removeEventListener('change',isStandalone);window.removeEventListener('beforeinstallprompt',before);window.removeEventListener('appinstalled',after);};
  },[]);
  async function install(){
    if(event){try{await event.prompt();const result=await event.userChoice;if(result.outcome==='accepted')setInstalled(true);}catch{setInstructions(true);}finally{setEvent(null);}}
    else setInstructions(true);
  }
  return <InstallContext.Provider value={{installed,install}}>{children}{instructions&&<div className="overlay install-overlay" onClick={()=>setInstructions(false)}><section className="install-sheet" role="dialog" aria-modal="true" aria-label="Instalar Cremoso" onClick={e=>e.stopPropagation()}><button className="icon-button" aria-label="Fechar instruções" onClick={()=>setInstructions(false)}><X/></button><img src="/icons/apple-touch-icon.png" width="80" height="80" alt="Sorvete Cremoso"/><h2>Cremoso no seu celular</h2><p>Abra direto pela tela inicial, em uma janela própria.</p><ol>{ios?<><li>Abra este endereço no <strong>Safari</strong>.</li><li>Toque em <strong>Compartilhar</strong> <Share size={15}/> e depois em <strong>Adicionar à Tela de Início</strong>.</li><li>Se aparecer, mantenha <strong>Abrir como App da Web</strong> ativado e toque em <strong>Adicionar</strong>.</li></>:<><li>Abra este endereço no <strong>Chrome</strong>.</li><li>Toque no menu <strong>⋮</strong> e escolha <strong>Instalar app</strong> ou <strong>Adicionar à tela inicial</strong>.</li><li>Confirme a instalação. O ícone aparecerá junto dos seus aplicativos.</li></>}</ol><button className="button primary full" onClick={()=>setInstructions(false)}>Entendi</button><small>Você precisa de internet para consultar e salvar os dados.</small></section></div>}</InstallContext.Provider>;
}
export function InstallButton({compact=false}:{compact?:boolean}) {
  const {installed,install}=useContext(InstallContext);
  if(installed)return null;
  return <button type="button" className={`button secondary full install-button ${compact?'compact':''}`} onClick={install}><Download size={17}/>{compact?'Instalar app':'Instalar no celular'}</button>;
}

