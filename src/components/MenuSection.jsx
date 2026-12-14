export default function MenuSection({title,subtitle,categories,id}){
 return <section className="menu-block" id={id}><div className="section-heading"><span className="kicker">{subtitle}</span><h2>{title}</h2></div><div className="menu-categories">{categories.map(category=><article className="menu-category" key={category.name}><h3>{category.name}</h3>{category.items.map(item=><div className="menu-row" key={item.name}><div><b>{item.name}</b>{item.description&&<p>{item.description}</p>}</div><strong>{item.price}</strong></div>)}</article>)}</div></section>;
}
