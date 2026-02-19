import React, { useState, useEffect } from 'react';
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

const Hero = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-cyan-50 py-12 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-in fade-in slide-in-from-bottom-10 duration-800">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight">Build faster with glassmorphism.</h1>
          <p className="mt-4 text-lg md:text-xl text-slate-700 max-w-prose">Experience the next-gen UI toolkit that fuses clarity, depth, and motion into every pixel.</p>
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg border border-slate-300 bg-white/70 backdrop-blur focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
            <button type="submit" className="px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 duration-300">Get Started</button>
          </form>
          {submitted && <p className="mt-3 text-sm text-green-700">Thanks! We'll be in touch.</p>}
        </div>
        <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-soft">
          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=800&fit=crop&auto=format"
            alt="Hero"
            className="w-full h-full object-cover"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Hero'; }}
          />
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: 'Sparkles', title: 'Clarity First', desc: 'Crystal-clear interfaces that guide users effortlessly.' },
    { icon: 'Layers', title: 'Depth & Motion', desc: 'Subtle parallax and blur effects for immersive depth.' },
    { icon: 'Zap', title: 'Lightning Fast', desc: 'Optimized rendering keeps interactions snappy.' },
    { icon: 'Palette', title: 'Themeable', desc: 'Swap palettes instantly with CSS custom properties.' }
  ];
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Why Glassly?</h2>
          <p className="mt-4 text-lg text-slate-600">Four pillars that make your product shine.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
          {features.map((f, i) => (
            <div key={i} className="group p-6 rounded-2xl bg-white/50 border border-slate-200/60 hover:shadow-soft hover:-translate-y-1 duration-300">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600">
                <Icon name={f.icon} className="w-6 h-6" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { step: 1, title: 'Install', desc: 'Drop the package into your project with a single command.' },
    { step: 2, title: 'Compose', desc: 'Mix glass cards, frosted navs, and blurred panels.' },
    { step: 3, title: 'Ship', desc: 'Deploy a polished, accessible UI that feels alive.' }
  ];
  return (
    <section className="py-12 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">How it works</h2>
          <p className="mt-4 text-lg text-slate-600">From zero to glass in three steps.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="relative p-6 rounded-2xl bg-white border border-slate-200/60 shadow-soft">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">{s.step}</div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const testimonials = [
    { name: 'Ava Chen', role: 'Design Lead', company: 'Lumio', img: 'photo-1494790108755-2616b612b5bc', text: 'Glassly elevated our dashboard overnight. The clarity is unreal.' },
    { name: 'Marcus Reed', role: 'Founder', company: 'Fleet AI', img: 'photo-1507003211169-0a1dd7228f2d', text: 'Integration took minutes. Our users feel the difference.' },
    { name: 'Sofia Patel', role: 'PM', company: 'Tide', img: 'photo-1438761681033-6461ffad8d80', text: 'Finally, a UI kit that respects motion and accessibility.' }
  ];
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, [testimonials.length]);
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Loved by builders</h2>
          <p className="mt-4 text-lg text-slate-600">Don't take our word for it.</p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto relative overflow-hidden">
          <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${index * 100}%)` }}>
            {testimonials.map((t) => (
              <div key={t.name} className="w-full flex-shrink-0 px-4">
                <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/60 text-center">
                  <img
                    src={`https://images.unsplash.com/${t.img}?w=80&h=80&fit=crop&auto=format&crop=face`}
                    alt={t.name}
                    className="mx-auto w-16 h-16 rounded-full object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/80x80/1a1a2e/eaeaea?text=User'; }}
                  />
                  <p className="mt-4 text-lg italic text-slate-700">“{t.text}”</p>
                  <div className="mt-4 font-semibold text-slate-900">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.role}, {t.company}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setIndex(i)} className={`w-2 h-2 rounded-full duration-300 ${i === index ? 'bg-indigo-600 w-6' : 'bg-slate-300'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { name: 'Starter', price: '$0', desc: 'For side projects', features: ['Up to 3 projects', 'Community support', 'Core components'] },
    { name: 'Pro', price: '$19', desc: 'For growing teams', features: ['Unlimited projects', 'Priority support', 'Advanced components', 'Custom themes'], popular: true },
    { name: 'Enterprise', price: '$49', desc: 'For organizations', features: ['SSO', SLA, 'Dedicated CSM', 'On-premise option'] }
  ];
  return (
    <section className="py-12 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Simple pricing</h2>
          <p className="mt-4 text-lg text-slate-600">Pick what fits. Scale as you grow.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p) => (
            <div key={p.name} className={`relative p-6 rounded-2xl border ${p.popular ? 'bg-indigo-50 border-indigo-300 shadow-lg' : 'bg-white border-slate-200'} shadow-soft`}>
              {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-semibold bg-indigo-600 text-white rounded-full">Most popular</div>}
              <div className="text-center">
                <h3 className="text-xl font-semibold text-slate-900">{p.name}</h3>
                <div className="mt-2 text-3xl font-bold text-slate-900">{p.price}<span className="text-base font-normal text-slate-500">/mo</span></div>
                <p className="text-slate-600">{p.desc}</p>
              </div>
              <ul className="mt-6 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-700"><Icon name="CheckCircle" className="w-4 h-4 text-indigo-600" />{f}</li>
                ))}
              </ul>
              <button className={`mt-6 w-full px-4 py-2 rounded-lg duration-300 ${p.popular ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}>Get started</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  return (
    <section className="py-12 md:py-24 bg-gradient-to-br from-indigo-600 to-cyan-600">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white">Ready to go glass?</h2>
        <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">Start building with Glassly today. No credit card required.</p>
        <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg border border-transparent bg-white/20 text-white placeholder-white/70 backdrop-blur focus:outline-none focus:ring-2 focus:ring-white"
            required
          />
          <button type="submit" className="px-6 py-3 rounded-lg bg-white text-indigo-600 hover:bg-slate-100 active:scale-95 duration-300">Start Free Trial</button>
        </form>
        {submitted && <p className="mt-3 text-sm text-white">Welcome aboard! Check your inbox.</p>}
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}