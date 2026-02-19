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
          <Link to="/pricing" className="text-slate-700 hover:text-indigo-600 duration-300">Pricing</Link>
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

const PricingHeader = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-cyan-50 py-12 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight">Simple, transparent pricing.</h1>
        <p className="mt-4 text-lg md:text-xl text-slate-700 max-w-2xl mx-auto">Start free, then scale as you grow. No hidden fees, ever.</p>
        <div className="mt-8 max-w-xl mx-auto bg-white/50 border border-slate-200/60 rounded-2xl p-6 shadow-soft">
          <img
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=600&fit=crop&auto=format"
            alt="Pricing hero"
            className="w-full h-48 object-cover rounded-xl"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x600/1a1a2e/eaeaea?text=Pricing'; }}
          />
        </div>
      </div>
    </section>
  );
};

const PricingCards = () => {
  const [isYearly, setIsYearly] = useState(false);
  const plans = [
    {
      name: 'Starter',
      desc: 'For personal projects',
      monthly: 0,
      yearly: 0,
      features: ['Up to 3 projects', 'Community support', 'Core glass components', 'Figma starter kit'],
      cta: 'Start free',
      popular: false
    },
    {
      name: 'Professional',
      desc: 'For growing teams',
      monthly: 19,
      yearly: 15,
      features: ['Unlimited projects', 'Priority support', 'Advanced motion kit', 'Custom theming', 'Team collaboration', 'Analytics addon'],
      cta: 'Start 14-day trial',
      popular: true
    },
    {
      name: 'Enterprise',
      desc: 'For large organizations',
      monthly: 49,
      yearly: 39,
      features: ['Everything in Pro', 'SSO & SAML', 'SLA guarantee', 'Dedicated CSM', 'On-premise option', 'Custom contract'],
      cta: 'Contact sales',
      popular: false
    }
  ];
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-center gap-4">
          <span className={`text-sm font-medium ${!isYearly ? 'text-slate-900' : 'text-slate-500'}`}>Monthly</span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="relative w-12 h-6 rounded-full bg-slate-200 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${isYearly ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm font-medium ${isYearly ? 'text-slate-900' : 'text-slate-500'}`}>Yearly <span className="text-green-600">(Save 20%)</span></span>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p) => (
            <div key={p.name} className={`relative p-6 rounded-2xl border ${p.popular ? 'bg-indigo-50 border-indigo-300 shadow-lg' : 'bg-white border-slate-200'} shadow-soft`}>
              {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-semibold bg-indigo-600 text-white rounded-full">Recommended</div>}
              <div className="text-center">
                <h3 className="text-xl font-semibold text-slate-900">{p.name}</h3>
                <p className="text-slate-600">{p.desc}</p>
                <div className="mt-4 flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-slate-900">${isYearly ? p.yearly : p.monthly}</span>
                  <span className="ml-1 text-slate-500">/mo</span>
                </div>
                {isYearly && p.yearly !== 0 && <p className="text-sm text-green-600">Billed yearly</p>}
              </div>
              <ul className="mt-6 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-700"><Icon name="CheckCircle" className="w-4 h-4 text-indigo-600" />{f}</li>
                ))}
              </ul>
              <button className={`mt-6 w-full px-4 py-2 rounded-lg duration-300 ${p.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>{p.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PlanComparison = () => {
  const rows = [
    { feature: 'Projects', starter: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
    { feature: 'Team seats', starter: '1', pro: '5', enterprise: 'Unlimited' },
    { feature: 'Components', starter: 'Core', pro: 'Core + Advanced', enterprise: 'Everything' },
    { feature: 'Custom themes', starter: '-', pro: '✓', enterprise: '✓' },
    { feature: 'SSO / SAML', starter: '-', pro: '-', enterprise: '✓' },
    { feature: 'Support', starter: 'Community', pro: 'Priority', enterprise: 'Dedicated CSM' },
    { feature: 'SLA', starter: '-', pro: '-', enterprise: '99.9 % uptime' }
  ];
  return (
    <section className="py-12 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Compare plans</h2>
          <p className="mt-4 text-lg text-slate-600">Pick the features you need.</p>
        </div>
        <div className="mt-12 max-w-4xl mx-auto rounded-2xl bg-white border border-slate-200/60 shadow-soft overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Feature</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Starter</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Professional</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.feature} className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                  <td className="px-6 py-3 text-slate-900">{r.feature}</td>
                  <td className="px-6 py-3 text-slate-600">{r.starter}</td>
                  <td className="px-6 py-3 text-slate-600">{r.pro}</td>
                  <td className="px-6 py-3 text-slate-600">{r.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: 'Can I cancel anytime?', a: 'Yes. Downgrades take effect at the end of your billing cycle.' },
    { q: 'Is there a free trial?', a: 'Absolutely. Every paid plan starts with a 14-day free trial—no card required.' },
    { q: 'What counts as a project?', a: 'A project is a single codebase or repository using Glassly components.' },
    { q: 'Do you offer discounts?', a: 'Non-profits and students get 50 % off any plan. Contact support.' },
    { q: 'Is VAT included?', a: 'All listed prices are excluding VAT. Tax is calculated at checkout based on your location.' }
  ];
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Frequently asked questions</h2>
          <p className="mt-4 text-lg text-slate-600">Everything else you need to know.</p>
        </div>
        <div className="mt-12 max-w-2xl mx-auto space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl border border-slate-200/60 bg-white shadow-soft">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-semibold text-slate-900">{f.q}</span>
                <Icon name={open === i ? 'ChevronUp' : 'ChevronDown'} className="w-5 h-5 text-slate-500" />
              </button>
              {open === i && (
                <div className="px-6 pb-4 text-slate-600">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Pricing() {
  return (
    <>
      <Header />
      <main>
        <PricingHeader />
        <PricingCards />
        <PlanComparison />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}