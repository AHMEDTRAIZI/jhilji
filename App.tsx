
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import Compatibility from './components/Compatibility';
import AppSupport from './components/AppSupport';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import LiveChat from './components/LiveChat';
import SocialProofPopup from './components/SocialProofPopup';
import PrivacyPolicy from './components/PrivacyPolicy';
import RefundPolicyPage from './components/RefundPolicyPage';
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import BlogPreview from './components/BlogPreview';
import ChannelMarquee from './components/ChannelMarquee';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import Comparison from './components/Comparison';
import FinalCTA from './components/FinalCTA';
import ChannelsPage from './components/ChannelsPage';
import InstallationTips from './components/InstallationTips';
import PricingPage from './components/PricingPage';
import AboutUs from './components/AboutUs';
import NotFoundPage from './components/NotFoundPage';
import IptvTestPage from './components/IptvTestPage';
import { getRouteMeta, getViewFromPath, ROUTES_METADATA } from './routes-data';
import { updateSEOForRoute } from './utils/seo';

export type ViewType = 'landing' | 'preise' | 'funktionen' | 'bewertungen' | 'kompatibilitaet' | 'faq' | 'privacy' | 'refund' | 'blog' | 'blog-post' | 'senderliste' | 'installation' | 'ueber-uns' | '404' | 'iptv-test';

interface AppProps {
  initialPath?: string;
}

const App: React.FC<AppProps> = ({ initialPath }) => {
  const getInitialState = () => {
    const path = initialPath || (typeof window !== 'undefined' ? window.location.pathname : '/');
    const { view, slug } = getViewFromPath(path);
    return {
      view: (view as ViewType) || 'landing',
      slug: slug || null
    };
  };

  const initial = getInitialState();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeView, setActiveView] = useState<ViewType>(initial.view);
  const [currentPostSlug, setCurrentPostSlug] = useState<string | null>(initial.slug);

  const safePushUrl = (path: string) => {
    if (typeof window !== 'undefined' && window.history) {
      try {
        if (window.location.pathname !== path) {
          window.history.pushState(null, '', path);
        }
      } catch (e) {
        console.warn('History API not accessible', e);
      }
    }
  };

  const navigateTo = (view: ViewType, idOrSlug?: string) => {
    setActiveView(view);
    
    if (view === 'blog-post' && idOrSlug) {
      setCurrentPostSlug(idOrSlug);
      const postPath = `/blog/${idOrSlug}`;
      safePushUrl(postPath);
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
      }
      return;
    }

    const matchedPath = Object.keys(ROUTES_METADATA).find(p => ROUTES_METADATA[p].view === view) || '/';
    safePushUrl(matchedPath);
    
    if (typeof window !== 'undefined') {
      if (view === 'landing' && idOrSlug) {
        setTimeout(() => {
          const element = document.getElementById(idOrSlug);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        window.scrollTo(0, 0);
      }
    }
  };

  // Client-side SEO update on SPA route changes
  useEffect(() => {
    if (typeof document === 'undefined') return;

    let path = Object.keys(ROUTES_METADATA).find(p => ROUTES_METADATA[p].view === activeView) || '/';
    if (activeView === 'blog-post' && currentPostSlug) {
      path = `/blog/${currentPostSlug}`;
    }
    
    updateSEOForRoute(path);
  }, [activeView, currentPostSlug]);

  // Handle browser back / forward navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleLocationChange = () => {
      const path = window.location.pathname;
      const { view, slug } = getViewFromPath(path);
      setActiveView(view as ViewType);
      setCurrentPostSlug(slug || null);
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Handle scroll state
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'landing':
        return (
          <>
            <section id="home"><Hero onNavigate={navigateTo} /></section>
            <ChannelMarquee />
            <section id="features" className="py-24 bg-[#0F0F0F]"><Features onNavigate={navigateTo} /></section>
            <AppSupport />
            <Stats />
            <HowItWorks onNavigate={navigateTo} />
            <section id="pricing" className="py-24 bg-[#0B0B0B]"><Pricing onNavigate={navigateTo} /></section>
            <section id="blog-preview" className="py-24 bg-[#0F0F0F] border-y border-white/5"><BlogPreview onNavigate={navigateTo} /></section>
            <section id="reviews" className="py-24 bg-[#0B0B0B]"><Reviews /></section>
            <section id="compatibility" className="py-24 bg-[#0F0F0F]"><Compatibility onNavigate={navigateTo} /></section>
            <section id="faq" className="py-24 bg-[#0B0B0B]"><FAQ onNavigate={navigateTo} /></section>
            <FinalCTA onNavigate={navigateTo} />
          </>
        );
      case 'preise':
        return <PricingPage onNavigate={navigateTo} />;
      case 'senderliste':
        return <ChannelsPage onNavigate={navigateTo} />;
      case 'funktionen':
        return (
          <div className="py-12 bg-[#0F0F0F] space-y-12">
            <Features onNavigate={navigateTo} isStandalone={true} />
            <Comparison onNavigate={navigateTo} />
          </div>
        );
      case 'bewertungen':
        return <div className="py-24 bg-[#0F0F0F]"><Reviews isStandalone={true} /></div>;
      case 'kompatibilitaet':
        return <div className="py-24"><Compatibility onNavigate={navigateTo} isStandalone={true} /></div>;
      case 'faq':
        return <div className="py-24 bg-[#0B0B0B]"><FAQ onNavigate={navigateTo} isStandalone={true} /></div>;
      case 'privacy':
        return <PrivacyPolicy onNavigate={navigateTo} />;
      case 'refund':
        return <RefundPolicyPage onNavigate={navigateTo} />;
      case 'blog':
        return <Blog onNavigate={navigateTo} />;
      case 'blog-post':
        return <BlogPost slug={currentPostSlug} onNavigate={navigateTo} />;
      case 'installation':
        return <InstallationTips onNavigate={navigateTo} />;
      case 'iptv-test':
        return <IptvTestPage onNavigate={navigateTo} />;
      case 'ueber-uns':
        return <AboutUs onNavigate={navigateTo} />;
      case '404':
        return <NotFoundPage onNavigate={navigateTo} />;
      default:
        return <NotFoundPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white overflow-x-hidden">
      <Header 
        isScrolled={isScrolled} 
        currentPage={activeView} 
        onNavigate={navigateTo}
      />
      
      <main className={activeView === 'landing' ? '' : 'pt-24 min-h-[70vh]'}>
        {renderContent()}
      </main>

      <footer id="footer">
        <Footer onNavigate={navigateTo} />
      </footer>
      
      {/* Back to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-24 right-8 z-[70] w-12 h-12 bg-white/5 border border-white/10 text-white rounded-full flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 backdrop-blur-md group ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Nach oben scrollen"
      >
        <svg className="w-6 h-6 transform -rotate-90 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <LiveChat />
      <SocialProofPopup />
    </div>
  );
};

export default App;
