import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import BookingBar from './components/BookingBar.jsx';
import Recipes from './components/Recipes.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import RegularFood from './components/RegularFood.jsx';
import Experience from './components/Experience.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-cream text-brand-ink">
      <Navbar />
      <Hero />
      <BookingBar />
      <Recipes />
      <WhyChooseUs />
      <RegularFood />
      <Experience />
      <Footer />
    </div>
  );
}
