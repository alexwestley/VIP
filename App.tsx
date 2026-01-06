
import React, { useState, useEffect } from 'react';
import MarketChart from './components/MarketChart.tsx';
import InsightTool from './components/InsightTool.tsx';
import AboutPage from './components/AboutPage.tsx';

const sectors = [
  {
    title: "Next-Gen Photovoltaics",
    desc: "Capitalizing on high-efficiency tandem cells and organic PV technologies that promise to double existing grid capacity.",
    icon: "☀️"
  },
  {
    title: "AI Infrastructure",
    desc: "Investing in the compute power and data centers required for the sovereign AI era, powered by renewable microgrids.",
    icon: "🧠"
  },
  {
    title: "Smart Grid Systems",
    desc: "AI-driven demand-response and distribution systems that solve the intermittency problem of renewable energy.",
    icon: "⚡"
  }
];

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: 'home' | 'about') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/10 blur-[120px] rounded-full -mr-24 -mt-24 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-blue-500/10 blur-[120px] rounded-full -ml-24 pointer-events-none"></div>
        
        <div className="container mx-auto relative z-10 text-center md:text-left">
          <div className="max-w-4xl">
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
              Intelligence Meets Energy
            </span>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-8">
              Investing in the <span className="gradient-text">Synergy</span> of Logic and Power.
            </h1>
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-12 max-w-2xl">
              Vicente Investment Partners identifies and scales high-growth companies at the intersection of renewable energy and artificial intelligence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={() => navigateTo('about')}
                className="bg-white text-slate-950 py-4 px-10 rounded-full font-bold text-lg hover:bg-slate-200 transition-all"
              >
                Our Thesis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Sectors */}
      <section id="sectors" className="py-32 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-serif mb-6">Our Core Focus Areas</h2>
            <div className="w-24 h-1 bg-emerald-500 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {sectors.map((s, i) => (
              <div key={i} className="glass-card p-10 rounded-3xl hover:border-emerald-500/40 transition-all group">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{s.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{s.title}</h3>
                <p className="text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Visualization */}
      <section id="data" className="py-32 px-6 bg-slate-900/20">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-8">Data-Driven Conviction</h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                The convergence of unlimited renewable energy and superintelligent systems represents the greatest wealth creation event in human history. Our proprietary data models suggest a compounding effect where each breakthrough in AI accelerates solar manufacturing, and vice-versa.
              </p>
              <ul className="space-y-4">
                {[
                  "Exponential reduction in PV manufacturing costs",
                  "AI-optimized supply chain resilience",
                  "Microgrid decentralization leveraging edge AI"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <span className="w-5 h-5 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center text-[10px]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <MarketChart />
          </div>
        </div>
      </section>

      {/* AI Insight Section */}
      <section id="insights" className="py-32 px-6 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-4xl font-serif mb-6">Interactive Intelligence</h2>
            <p className="text-slate-400">
              Access the same real-time market analysis engine used by our partners. Query our system for the latest developments in our focus sectors.
            </p>
          </div>
          <InsightTool />
        </div>
      </section>
    </>
  );

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md py-4 border-b border-slate-800' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg shadow-emerald-500/20">V</div>
            <span className="font-serif text-2xl tracking-tight hidden sm:block">Vicente</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide text-slate-300">
            <button onClick={() => navigateTo('home')} className={`transition-colors ${currentPage === 'home' ? 'text-emerald-400 font-bold' : 'hover:text-emerald-400'}`}>Home</button>
            <button onClick={() => navigateTo('about')} className={`transition-colors ${currentPage === 'about' ? 'text-emerald-400 font-bold' : 'hover:text-emerald-400'}`}>About Us</button>
            {currentPage === 'home' && (
              <>
                <a href="#sectors" className="hover:text-emerald-400 transition-colors">Sectors</a>
                <a href="#insights" className="hover:text-emerald-400 transition-colors">AI Insights</a>
              </>
            )}
            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
          </div>
          <button className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold py-2 px-6 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/20">
            Get Started
          </button>
        </div>
      </nav>

      {/* Dynamic Content */}
      <main>
        {currentPage === 'home' ? renderHome() : <AboutPage />}
      </main>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-slate-950 pt-32 pb-12 border-t border-slate-900 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => navigateTo('home')}>
                <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center font-bold text-xl">V</div>
                <span className="font-serif text-3xl tracking-tight">Vicente Investment Partners</span>
              </div>
              <p className="text-slate-400 max-w-sm mb-8">
                Pioneering the future of investment through the dual lens of energy sustainability and computational intelligence.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-slate-500">Navigation</h4>
              <ul className="space-y-4 text-slate-400">
                <li><button onClick={() => navigateTo('home')} className="hover:text-emerald-400 transition-colors">Home</button></li>
                <li><button onClick={() => navigateTo('about')} className="hover:text-emerald-400 transition-colors">About Us</button></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Portfolio</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-slate-500">Contact</h4>
              <ul className="space-y-4 text-slate-400">
                <li>interest@vicenteinvestmentpartners.com</li>
                <li>707-992-5945</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-900 flex flex-col md:row justify-between items-center gap-6">
            <p className="text-slate-600 text-sm">© 2023 Vicente Investment Partners. All rights reserved.</p>
            <div className="flex gap-8 text-slate-600 text-sm">
              <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Regulatory Disclosure</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
