import React from 'react';
import Header from './Header/Header';
import HeroSection from './components/Sections/HeroSection';
import BrandsSection from './components/Sections/BrandsSection';
import PromoSection from './components/Sections/PromoSection';
import ProductsSection from './components/Sections/ProductsSection';
import FeaturesSection from './components/Sections/FeaturesSection';
import BlogSection from './components/Sections/BlogSection';
import Footer from './components/Footer/Footer';
import './main.scss';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <HeroSection />
        <BrandsSection />
        <PromoSection />
        <ProductsSection />
        <FeaturesSection />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;