const dishes = [
  { name: "Greek Salad", price: "$12.99", icon: "🥗", description: "Crisp greens, tomatoes, olives and creamy feta with our house dressing." },
  { name: "Lemon Chicken", price: "$18.50", icon: "🍋", description: "Tender chicken with roasted lemon, herbs and a side of seasonal vegetables." },
  { name: "Baklava", price: "$7.50", icon: "🍯", description: "Flaky pastry layered with nuts, honey and a hint of cinnamon." }
];

export default function Specials({ onBook }) {
  return (
    <section className="specials section-wrap" id="menu" aria-labelledby="specials-heading">
      <div className="section-heading">
        <div><p className="eyebrow">Made fresh every day</p><h2 id="specials-heading">This week's specials</h2></div>
        <button className="secondary-button" type="button" onClick={onBook}>Book your table</button>
      </div>
      <div className="dish-grid">
        {dishes.map((dish) => (
          <article className="dish-card" key={dish.name}>
            <div className="dish-art" aria-hidden="true">{dish.icon}</div>
            <div className="dish-content">
              <div className="dish-title"><h3>{dish.name}</h3><span>{dish.price}</span></div>
              <p>{dish.description}</p>
              <button type="button" className="text-button" onClick={onBook}>Reserve to enjoy <span aria-hidden="true">→</span></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
