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
          <Link to="/about" className="text-slate-700 hover:text-indigo-600 duration-300">About</Link>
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

const CompanyStory = () => {
  const timeline = [
    { year: '2021', title: 'Idea born', desc: 'Founders frustrated by opaque UI tools sketch glassmorphism concepts in a tiny Copenhagen café.' },
    { year: '2022', title: 'Seed round', desc: 'Raised $2 M to build the world’s first true glassmorphism toolkit for React.' },
    { year: '2023', title: 'Public launch', desc: 'Glassly 1.0 hits Product Hunt #1 with 3 k stars in week one.' },
    { year: '2024', title: 'Global team', desc: 'Distributed across 12 cities, powering 12 k+ teams in 40 countries.' },
    { year: '2025', title: 'Today', desc: 'Continuing to push clarity, depth, and motion for the modern web.' }
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 to-cyan-50 py-12 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight">We believe interfaces should feel like glass.</h1>
          <p className="mt-4 text-lg md:text-xl text-slate-700">Transparent, lightweight, and beautiful. Our journey started with a simple sketch in a Copenhagen café and grew into a global mission.</p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto relative">
          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&h=600&fit=crop&auto=format"
            alt="Office"
            className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-soft"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x600/1a1a2e/eaeaea?text=Office'; }}
          />
        </div>
        <div className="mt-12 max-w-3xl mx-auto relative">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-indigo-200"></div>
          {timeline.map((t, i) => (
            <div key={t.year} className="relative pl-12 md:pl-24 pb-10">
              <div className="absolute left-4 md:left-6 w-4 h-4 rounded-full bg-indigo-600 -translate-x-1/2" />
              <div className="text-sm text-indigo-600 font-semibold">{t.year}</div>
              <h3 className="mt-1 text-xl font-bold text-slate-900">{t.title}</h3>
              <p className="mt-1 text-slate-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const members = [
    { name: 'Mads Eriksen', role: 'Co-Founder & CEO', img: 'photo-1507003211169-0a1dd7228f2d', bio: 'Former design lead at Spotify. Loves espresso and minimalism.' },
    { name: 'Liv Strand', role: 'Co-Founder & CTO', img: 'photo-1494790108755-2616b612b5bc', bio: 'Ex-Google engineer, TypeScript addict, runner.' },
    { name: 'Noor Al-Rashid', role: 'Head of Product', img: 'photo-1438761681033-6461ffad8d80', bio: 'Bridges design and code; previously at Figma.' },
    { name: 'Kai Nielsen', role: 'Lead Engineer', img: 'photo-1500648767791-00dcc994a43e', bio: 'Open-source contributor, performance nerd.' },
    { name: 'Sofie Lund', role: 'Design Director', img: 'photo-1534528741775-53994a69daeb', bio: 'Crafts every pixel; previously at Apple.' },
    { name: 'Carlos Gómez', role: 'Community Manager', img: 'photo-1539571696357-5a69c17a67c0', bio: 'Makes you feel at home; ex-Notion advocate.' }
  ];
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Meet the humans</h2>
          <p className="mt-4 text-lg text-slate-600">Distributed across 12 cities, united by clarity.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
          {members.map((m) => (
            <div key={m.name} className="group p-6 rounded-2xl bg-white/50 border border-slate-200/60 hover:shadow-soft hover:-translate-y-1 duration-300 text-center">
              <img
                src={`https://images.unsplash.com/${m.img}?w=200&h=200&fit=crop&auto=format&crop=face`}
                alt={m.name}
                className="mx-auto w-24 h-24 rounded-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/200x200/1a1a2e/eaeaea?text=User'; }}
              />
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{m.name}</h3>
              <p className="text-indigo-600">{m.role}</p>
              <p className="mt-2 text-slate-600 text-sm">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MissionValues = () => {
  const values = [
    { title: 'Clarity', desc: 'Transparency in code, design, and communication.', icon: 'Sun' },
    { title: 'Depth', desc: 'Layers of polish that reward curiosity.', icon: 'Layers' },
    { title: 'Motion', desc: 'Thoughtful animation that guides and delights.', icon: 'Zap' },
    { title: 'Access', desc: 'Beautiful UI should be available to everyone.', icon: 'Users' }
  ];
  return (
    <section className="py-12 md:py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Our mission</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-prose">We’re on a quest to make digital surfaces feel as clear and tactile as glass—bringing calm, confidence, and delight to every interaction.</p>
            <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-2xl p-6">
              <p className="text-indigo-900 italic">“If we can reduce cognitive load by just 10 %, we’ve given the world back millions of hours of human attention.”</p>
              <div className="mt-3 text-sm text-indigo-700">— Mads & Liv, Co-Founders</div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="p-4 rounded-2xl bg-white border border-slate-200/60 shadow-soft">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Icon name={v.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{v.title}</h3>
                    <p className="text-sm text-slate-600">{v.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInfo = () => {
  const offices = [
    { city: 'Copenhagen', country: 'Denmark', flag: '🇩🇰', img: 'photo-1506905925346-21bda4d32df4', email: 'cph@glassly.io' },
    { city: 'San Francisco', country: 'USA', flag: '🇺🇸', img: 'photo-1470071459604-3b5ec3a7fe05', email: 'sf@glassly.io' },
    { city: 'Singapore', country: 'Singapore', flag: '🇸🇬', img: 'photo-1469854523086-cc02fe5d8800', email: 'sg@glassly.io' }
  ];
  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Say hello</h2>
          <p className="mt-4 text-lg text-slate-600">We’d love to hear from you—whether you’re a customer, contributor, or future teammate.</p>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {offices.map((o) => (
            <div key={o.city} className="group relative rounded-2xl overflow-hidden shadow-soft">
              <img
                src={`https://images.unsplash.com/${o.img}?w=800&h=400&fit=crop&auto=format`}
                alt={o.city}
                className="w-full h-48 object-cover group-hover:scale-105 duration-500"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/1a1a2e/eaeaea?text=City'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{o.flag}</span>
                  <div>
                    <div className="font-semibold">{o.city}</div>
                    <div className="text-sm opacity-90">{o.country}</div>
                  </div>
                </div>
                <a href={`mailto:${o.email}`} className="mt-2 inline-flex items-center gap-2 text-sm underline-offset-2 hover:underline">
                  <Icon name="Mail" className="w-4 h-4" />{o.email}
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 max-w-2xl mx-auto rounded-2xl bg-slate-50 border border-slate-200/60 p-6 text-center">
          <Icon name="Headphones" className="mx-auto w-8 h-8 text-indigo-600" />
          <h3 className="mt-3 text-lg font-semibold text-slate-900">Support & media</h3>
          <p className="text-slate-600">For press, partnerships, or anything else, reach us at <a href="mailto:hello@glassly.io" className="text-indigo-600 underline">hello@glassly.io</a></p>
        </div>
      </div>
    </section>
  );
};

export default function About() {
  return (
    <>
      <Header />
      <main>
        <CompanyStory />
        <Team />
        <MissionValues />
        <ContactInfo />
      </main>
      <Footer />
    </>
  );
}