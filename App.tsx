
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import MobileBottomBar from './components/MobileBottomBar';
import ServicesPage from './pages/ServicesPage';
import QuotePage from './pages/QuotePage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';

export type Page = 'home' | 'services' | 'quote' | 'faq' | 'contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={navigateTo} activePage={currentPage} />
      
      <main className="pb-16 md:pb-0">
        {currentPage === 'home' && (
          <>
            <Hero onGetQuote={() => navigateTo('quote')} />
            <TrustStrip />
            <HowItWorks />
            <Services onViewAll={() => navigateTo('services')} />
            <WhyChooseUs />
            <Testimonials />
            <CTABanner onGetQuote={() => navigateTo('quote')} />
            <FAQ onViewAll={() => navigateTo('faq')} />
          </>
        )}
        {currentPage === 'services' && <ServicesPage onGetQuote={() => navigateTo('quote')} />}
        {currentPage === 'quote' && <QuotePage />}
        {currentPage === 'faq' && <FAQPage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigateTo} />
      <MobileBottomBar onGetQuote={() => navigateTo('quote')} />
    </div>
  );
};

export default App;
