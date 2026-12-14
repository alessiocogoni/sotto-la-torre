import { useState } from 'react';

const whatsappUrl = 'https://wa.me/393881617557?text=Ciao%2C%20vorrei%20prenotare%20un%20tavolo%20da%20Sotto%20la%20Torre.%20Potete%20indicarmi%20la%20disponibilit%C3%A0%3F';

const links = [['La storia','#storia'],['La cucina','#cucina'],['Pizzeria','#menu'],['Bevande','#menu'],['Dove siamo','#contatti']];
export default function Header(){
  const [open,setOpen]=useState(false);
  return <><div className="topline">TORRE DEGLI ULIVI <span>•</span> CAPOTERRA, SARDEGNA <span>•</span> RISTORANTE & PIZZERIA</div><header className="header"><a className="brand" href="#home" onClick={()=>setOpen(false)}><img className="brand-logo" src={`${import.meta.env.BASE_URL}apple-touch-icon.png`} alt="" /><span><b>SOTTO LA TORRE</b><small>RISTORANTE · PIZZERIA</small></span></a><button className="mobile-toggle" aria-label={open?'Chiudi navigazione':'Apri navigazione'} aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/></button><nav className={open?'nav nav-open':'nav'}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-book" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={()=>setOpen(false)}>Prenota su WhatsApp ↗</a></nav></header></>;
}
