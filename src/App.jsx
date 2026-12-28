import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Specials from "./components/Specials";
import BookingPage from "./components/BookingPage";
import Footer from "./components/Footer";

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header onBook={() => setBookingOpen(true)} />
      <main id="main-content">
        {bookingOpen ? (
          <BookingPage onBack={() => setBookingOpen(false)} />
        ) : (
          <>
            <Hero onBook={() => setBookingOpen(true)} />
            <Specials onBook={() => setBookingOpen(true)} />
            <section className="about-section" aria-labelledby="about-heading">
              <div>
                <p className="eyebrow">Our story</p>
                <h2 id="about-heading">A little taste of the Mediterranean</h2>
                <p>At Little Lemon, we bring people together over fresh ingredients, bright flavours and recipes inspired by the Mediterranean coast.</p>
              </div>
              <div className="about-art" role="img" aria-label="Illustration of Mediterranean lemons and leaves">
                <span className="lemon lemon-one">🍋</span><span className="lemon lemon-two">🍋</span><span className="leaf">✦</span>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
