import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import MenuSection from './components/MenuSection.jsx';
import { pizzaCategories, drinksCategories, restaurantMenu } from './data/menu.js';
import torre from './assets/torre-al-tramonto.webp';
import veranda from './assets/veranda-di-sera.webp';
import antipastiMare from './assets/tavola-antipasti-di-mare.jpg';
import tagliere from './assets/tagliere-salumi-formaggi.jpg';

const whatsappUrl='https://wa.me/393881617557?text=Ciao%2C%20vorrei%20prenotare%20un%20tavolo%20da%20Sotto%20la%20Torre.%20Potete%20indicarmi%20la%20disponibilit%C3%A0%3F';
const mapUrl='https://www.google.com/maps?q=Ristorante%20Sotto%20La%20Torre%2C%20Localit%C3%A0%20Torre%20degli%20Ulivi%2C%2009012%20Capoterra%20CA&output=embed';
const openingHours=[['Lunedì','Chiuso'],['Martedì','8:00 - 00:00'],['Mercoledì','8:00 - 00:00'],['Giovedì','8:00 - 00:00'],['Venerdì','8:00 - 00:00'],['Sabato','8:00 - 00:00'],['Domenica','9:00 - 00:00']];
const logo=`${import.meta.env.BASE_URL}apple-touch-icon.png`;
const slides=[
 {src:torre,pos:'68% center',alt:'La Torre di Su Loi al tramonto, affacciata sul mare',title:'Il mare di Sardegna, portato a tavola'},
 {src:veranda,alt:'La veranda di Sotto la Torre illuminata di sera',title:'Le sere in veranda, ai piedi della Torre'}
];
const blocks=[
 {id:'cucina',tone:'mare',title:'Il Mare',sub:'Sapori che arrivano dalla costa.',text:'Antipasti da condividere e piatti che parlano di mare.',img:antipastiMare,alt:'Antipasti di mare serviti in tavola'},
 {id:'terra',tone:'terra',title:'La Terra',sub:'La Sardegna in un tagliere.',text:'Salumi, formaggi e olive per cominciare con calma.',img:tagliere,alt:'Tagliere di salumi, formaggi e olive'}
];

function Slider(){
 const [current,setCurrent]=useState(0);
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const timer=setTimeout(()=>setCurrent((current+1)%slides.length),6000);
  return ()=>clearTimeout(timer);
 },[current]);
 return <section className="slider" aria-label="In evidenza">
  {slides.map((slide,i)=><img key={slide.src} className={i===current?'slide active':'slide'} src={slide.src} style={{objectPosition:slide.pos}} alt={i===current?slide.alt:''}/>)}
  <div className="slider-content"><img src={logo} alt=""/><span>Sotto la Torre</span><h1>{slides[current].title}</h1></div>
  <div className="slider-dots">{slides.map((slide,i)=><button key={slide.src} type="button" className={i===current?'active':''} aria-label={`Mostra foto ${i+1}`} onClick={()=>setCurrent(i)}/>)}</div>
  <a className="slider-down" href="#storia" aria-label="Scorri alla storia"/>
 </section>;
}

export default function App(){
 return <><Header/><main id="home"><Slider/>
 <section className="intro" id="storia"><h2>La nostra storia</h2><p>Ci trovi a Torre degli Ulivi, a Capoterra, in un angolo di Sardegna dove il paesaggio racconta storie antiche e ogni incontro merita il suo tempo.</p><p>La Torre di Su Loi, sentinella di pietra affacciata sul territorio, dà carattere a questo luogo. Da qui prende ispirazione la nostra idea di ospitalità: genuina, curata e legata alla nostra terra.</p><a className="pill" href="#cucina">Scopri la cucina</a></section>
 {blocks.map(block=><section className={`feature feature-${block.tone}`} id={block.id} key={block.id}><div className="feature-text"><h2>{block.title}</h2><i aria-hidden="true"><b/><b/><b/><b/></i><h3>{block.sub}</h3><p>{block.text}</p><a className="pill" href="#menu">Vedi il menu</a></div><img src={block.img} alt={block.alt}/></section>)}
 <section className="band" style={{backgroundImage:`linear-gradient(rgba(12,32,62,.68),rgba(12,32,62,.68)),url("${veranda}")`}}><div><h2>Noi</h2><p>Una tavola da condividere, ai piedi della Torre di Su Loi.</p><a className="pill pill-light" href="#contatti">Vieni a trovarci</a></div></section>
 <MenuSection restaurantCategories={restaurantMenu} pizzaCategories={pizzaCategories} drinksCategories={drinksCategories}/>
 <section className="visit" id="contatti"><h2>Dove Siamo</h2><div className="visit-grid"><div className="visit-info">
 <div className="visit-card"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><div><h3>Indirizzo</h3><address>Località Torre degli Ulivi A<br/>09012 La Maddalena CA, Italia</address></div></div>
 <div className="visit-card"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg><div><h3>Telefono</h3><p><a href="tel:+390706490733">Tel: 070 649 0733</a><a href="tel:+393881617557">Cell: +39 388 161 7557</a></p></div></div>
 <div className="visit-card"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><div><h3>Orari di Apertura</h3><dl>{openingHours.map(([day,time])=><div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl></div></div>
 </div><iframe title="Mappa del Ristorante Sotto la Torre" src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div></section></main>
 <footer className="footer site-foot"><div className="foot-grid">
  <div><img className="foot-logo" src={logo} alt=""/><b>SOTTO LA TORRE</b><p>Località Torre degli Ulivi A<br/>09012 La Maddalena CA</p><p><a href="tel:+390706490733">070 649 0733</a><br/><a href="tel:+393881617557">+39 388 161 7557</a></p></div>
  <div><b>ORARI</b><p>Lunedì chiuso<br/>Martedì - Sabato 8:00 - 00:00<br/>Domenica 9:00 - 00:00</p></div>
  <div><p>Seguici sui social</p><div className="foot-photos"><img src={antipastiMare} alt=""/><img src={tagliere} alt=""/><img src={veranda} alt=""/></div><nav className="footer-social" aria-label="I nostri social"><a className="social social-instagram" href="https://www.instagram.com/sotto_la_torre/" target="_blank" rel="noreferrer">Instagram</a><a className="social social-facebook" href="https://www.facebook.com/torresu.loi" target="_blank" rel="noreferrer">Facebook</a><a className="social social-tiktok" href="https://www.tiktok.com/@sottolatorre_" target="_blank" rel="noreferrer">TikTok</a></nav></div>
 </div><div className="foot-bottom">© {new Date().getFullYear()} Sotto la Torre · Capoterra</div></footer>
 <a className="to-top" href="#home">Su</a></>;
}
