export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand"><span aria-hidden="true">🍋</span><strong>Little Lemon</strong><small>Mediterranean Kitchen</small></div>
        <div><h2>Visit us</h2><p>123 Mediterranean Avenue<br />Chicago, IL</p></div>
        <div><h2>Contact</h2><p><a href="tel:+13125550123">(312) 555-0123</a><br /><a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a></p></div>
        <div><h2>Opening hours</h2><p>Mon–Fri: 5pm–10pm<br />Sat–Sun: 12pm–11pm</p></div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Little Lemon. Capstone demonstration project.</p>
    </footer>
  );
}
