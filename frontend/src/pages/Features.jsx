import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-slate-200/60">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-slate-900">Glassly</div>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-slate-700 hover:text-indigo-600 duration-300">Home</Link>
          <Link to="/features" className="text-slate-700 hover:text-indigo-600 duration-300">Features</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 duration-300">Login</button>
          <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 duration-300">Start Free Trial</button>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-xl font-bold text-slate-900 mb-2">Glassly</div>
            <p className="text-slate-600">The modern way to build & ship.</p>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-2">Product</div>
            <ul className="space-y-1 text-slate-600"><li>Features</li><li>Pricing</li><li>API</li></ul>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-2">Company</div>
            <ul className="space-y-1 text-slate-600"><li>About</li><li>Careers</li><li>Contact</li></ul>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-2">Legal</div>
            <ul className="space-y-1 text-slate-600"><li>Privacy</li><li>Terms</li></ul>
          </div>
        </div>
        <div className="mt-8 text-center text-slate-500 text-sm">© 2025 Glassly. All rights reserved.</div>
      </div>
    </footer>
  );
};

const FeatureOverview = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-cyan-50 py-12 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-in fade-in slide-in-from-bottom-10 duration-800">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight">Every feature you need.</h1>
          <p className="mt-4 text-lg md:text-xl text-slate-700 max-w-prose">A complete glassmorphism toolkit—responsive, accessible, and ready to drop into any project.</p>
        </div>
        <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-soft">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&auto=format"
            alt="Dashboard"
            className="w-full h-full object-cover"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Dashboard'; }}
          />
        </div>
      </div>
    </section>
  );
};

const FeatureGrid = () => {
  const [expanded, setExpanded] = useState(null);
  const features = [
    { id: 1, icon: 'Palette', title: 'Theming Engine', short: 'Swap palettes instantly', long: 'CSS custom properties power every color, radius, and shadow—switch themes at runtime without recompiling.' },
    { id: 2, icon: 'Layers', title: 'Frosted Glass', short: 'Authentic blur effects', long: 'Hardware-accelerated backdrop-filter delivers buttery frosted panels that feel native on any device.' },
    { id: 3, icon: 'Zap', title: 'Motion Kit', short: 'Micro-interactions', long: 'Pre-built transition presets—slide, scale, shimmer—optimized for 60 fps and reduced motion respect.' },
    { id: 4, icon: 'Grid', title: 'Layout Primitives', short: 'Responsive grids', long: 'Drop-in grid and flex helpers that automatically adapt from mobile to ultrawide—no media queries needed.' },
    { id: 5, icon: 'Shield', title: 'Accessibility First', short: 'WCAG 2.2 compliant', long: 'ARIA labels, focus rings, and color-contrast tests baked in—your UI works for everyone out of the box.' },
    { id: 6, icon: 'Code', title: 'Developer DX', short: 'TypeScript + IntelliSense', long: 'Fully typed components with inline JSDoc examples—ship faster with autocomplete that actually understands props.' }
  ];
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Deep dive into features</h2>
          <p className="mt-4 text-lg text-slate-600">Hover any card to reveal details.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
          {features.map((f) => (
            <div
              key={f.id}
              onMouseEnter={() => setExpanded(f.id)}
              onMouseLeave={() => setExpanded(null)}
              className="group p-6 rounded-2xl bg-white/50 border border-slate-200/60 hover:shadow-soft hover:-translate-y-1 duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600">
                <Icon name={f.icon} className="w-6 h-6" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-slate-600 group-hover:text-slate-800 duration-300">{expanded === f.id ? f.long : f.short}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const UseCases = () => {
  const cases = [
    { industry: 'Fintech', img: 'photo-1554224155-8d04cb21cd6c', desc: 'Glass cards for secure dashboards that build trust through transparency.', icon: 'DollarSign' },
    { industry: 'Healthtech', img: 'photo-1576091160399-112ba8d25d1d', desc: 'Calm, readable interfaces that reduce patient anxiety and improve clarity.', icon: 'Heart' },
    { industry: 'E-commerce', img: 'photo-1472851294608-062f824d29cc', desc: 'Floating product panels that feel premium and boost conversion.', icon: 'ShoppingBag' },
    { industry: 'SaaS Platforms', img: 'photo-1551650975-87deedd944c3', desc: 'On-brand admin UIs that ship in days, not weeks.', icon: 'Cloud' }
  ];
  return (
    <section className="py-12 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Built for every industry</h2>
          <p className="mt-4 text-lg text-slate-600">See how teams adapt Glassly to their domain.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((c) => (
            <div key={c.industry} className="group relative rounded-2xl overflow-hidden shadow-soft">
              <img
                src={`https://images.unsplash.com/${c.img}?w=800&h=600&fit=crop&auto=format`}
                alt={c.industry}
                className="w-full h-64 object-cover group-hover:scale-105 duration-500"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Case'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <div className="flex items-center gap-2">
                  <Icon name={c.icon} className="w-5 h-5" />
                  <div className="font-semibold">{c.industry}</div>
                </div>
                <p className="mt-1 text-sm opacity-90">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Integrations = () => {
  const integrations = [
    { name: 'React', logo: 'react', status: 'native' },
    { name: 'Vue', logo: 'vue', status: 'official' },
    { name: 'Svelte', logo: 'svelte', status: 'community' },
    { name: 'Tailwind', logo: 'tailwind', status: 'native' },
    { name: 'Figma', logo: 'figma', status: 'plugin' },
    { name: 'Storybook', logo: 'storybook', status: 'addon' }
  ];
  const badgeColor = {
    native: 'bg-green-100 text-green-700',
    official: 'bg-indigo-100 text-indigo-700',
    community: 'bg-slate-100 text-slate-700',
    plugin: 'bg-purple-100 text-purple-700',
    addon: 'bg-amber-100 text-amber-700'
  };
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Plays well with others</h2>
          <p className="mt-4 text-lg text-slate-600">Plug Glassly into your existing stack.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 lg:grid-cols-6 gap-6">
          {integrations.map((i) => (
            <div key={i.name} className="group p-4 rounded-2xl bg-white border border-slate-200/60 hover:shadow-soft hover:-translate-y-1 duration-300 text-center">
              <div className="h-12 flex items-center justify-center">
                <Icon name="Box" className="w-8 h-8 text-slate-400 group-hover:text-indigo-600 duration-300" />
              </div>
              <div className="mt-3 font-semibold text-slate-900">{i.name}</div>
              <div className={`mt-2 inline-block px-2 py-1 text-xs rounded-full ${badgeColor[i.status]}`}>{i.status}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Features() {
  return (
    <>
      <Header />
      <main>
        <FeatureOverview />
        <FeatureGrid />
        <UseCases />
        <Integrations />
      </main>
      <Footer />
    </>
  );
}