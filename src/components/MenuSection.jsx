import { useState } from 'react';

const menuTabs = [
  { id: 'ristorante', label: 'Ristorante', note: 'La carta della cucina' },
  { id: 'pizze', label: 'Pizze', note: 'Le nostre pizze' },
  { id: 'bevande', label: 'Bevande', note: 'Da bere e brindare' }
];

export default function MenuSection({restaurantCategories, pizzaCategories, drinksCategories}) {
  const [activeMenu, setActiveMenu] = useState('ristorante');
  const [activeCategory, setActiveCategory] = useState(null);
  const categories = activeMenu === 'ristorante' ? restaurantCategories : activeMenu === 'pizze' ? pizzaCategories : drinksCategories;
  const activeTab = menuTabs.find(tab => tab.id === activeMenu);
  const selectMenu = id => { setActiveMenu(id); setActiveCategory(null); };
  return <section className="compact-menu" id="menu">
    <div className="compact-menu-head"><span className="kicker">SOTTO LA TORRE · LA CARTA</span><h2>Il nostro <em>menu.</em></h2><p>Scegli cosa vuoi scoprire. Apri soltanto la sezione che ti interessa.</p></div>
    <div className="menu-tabs" role="tablist" aria-label="Sezioni del menu">
      {menuTabs.map(tab => <button key={tab.id} type="button" role="tab" aria-selected={activeMenu === tab.id} className={activeMenu === tab.id ? 'menu-tab active' : 'menu-tab'} onClick={() => selectMenu(tab.id)}><span>{tab.label}</span><small>{tab.note}</small></button>)}
    </div>
    <div className="menu-panel" role="tabpanel">
      <div className="menu-panel-title"><div><span className="kicker">{activeTab.note}</span><h3>{activeTab.label}</h3></div><span className="menu-count">{categories.length} {categories.length === 1 ? 'categoria' : 'categorie'}</span></div>
      <div className="menu-accordions">{categories.map((category,index) => {
        const isOpen = activeCategory === category.name;
        return <article className={isOpen ? 'menu-accordion open' : 'menu-accordion'} key={category.name}>
          <button type="button" className="category-toggle" aria-expanded={isOpen} onClick={() => setActiveCategory(isOpen ? null : category.name)}><span className="category-number">{String(index+1).padStart(2,'0')}</span><span className="category-name">{category.name}</span><span className="category-meta">{category.items.length ? category.items.length + ' proposte' : 'In aggiornamento'}</span><span className="category-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span></button>
          {isOpen && <div className="category-content">{category.items.length ? category.items.map(item => <div className="menu-row" key={item.name}><div><b>{item.name}</b>{item.description && <p>{item.description}</p>}{item.seasonal && <small className="seasonal-label">Solo in stagione</small>}</div><strong>{item.price}</strong></div>) : <p className="menu-pending">Questa sezione sarà completata con i piatti e i prezzi della carta ufficiale del ristorante.</p>}</div>}
        </article>;
      })}</div>
      {activeMenu === 'ristorante' && <p className="menu-footnote">Coperto: <strong>2,50 €</strong> a persona.</p>}
    </div>
  </section>;
}
