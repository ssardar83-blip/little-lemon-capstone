export default function Hero({ onBook }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Chicago · Mediterranean</p>
          <h1 id="hero-title">Little Lemon</h1>
          <h2>Fresh flavours. Warm moments.</h2>
          <p>Enjoy a relaxed dining experience with seasonal ingredients and Mediterranean favourites made with love.</p>
          <button className="primary-button" type="button" onClick={onBook}>Reserve a table</button>
        </div>
        <div className="hero-visual" role="img" aria-label="Mediterranean-inspired plate with lemon, vegetables and herbs">
          <div className="plate"><span>🥗</span><span>🍋</span><span>🫒</span></div>
          <span className="visual-caption">Fresh · Seasonal · Delicious</span>
        </div>
      </div>
    </section>
  );
}
