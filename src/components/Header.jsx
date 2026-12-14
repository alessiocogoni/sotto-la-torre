import { useState } from 'react';

const links = [['La storia','#storia'],['La cucina','#cucina'],['Pizzeria','#pizzeria'],['Bevande','#bevande'],['Dove siamo','#contatti']];
export default function Header(){
  const [open,setOpen]=useState(false);
  return <><div className="topline">TORRE DEGLI ULIVI <span>•</span> CAPOTERRA, SARDEGNA <span>•</span> RISTORANTE & PIZZERIA</div><header className="header"><a className="brand" href="#home" onClick={()=>setOpen(false)}><span className="brand-symbol">⌂</span><span><b>SOTTO LA TORRE</b><small>RISTORANTE · PIZZERIA</small></span></a><button className="mobile-toggle" aria-label={open?'Chiudi navigazione':'Apri navigazione'} aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/></button><nav className={open?'nav nav-open':'nav'}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-book" href="#contatti" onClick={()=>setOpen(false)}>Prenota un tavolo ↗</a></nav></header></>;
}
