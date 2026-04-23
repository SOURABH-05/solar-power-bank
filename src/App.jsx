import React, { useState, useEffect } from 'react';
import { Battery, Zap, Sun, Shield, Droplets, Lightbulb, CheckCircle2, Star, CreditCard, Truck, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

const Header = () => (
  <header style={{ padding: '1rem', borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-dark)', position: 'sticky', top: 0, zIndex: 50 }}>
    <div className="container flex items-center justify-between">
      <div className="flex items-center gap-sm">
        <Sun className="text-primary" size={28} />
        <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>EcoCharge<span className="text-primary">.</span></span>
      </div>
      <div className="flex items-center gap-md">
        <div className="flex items-center gap-sm" style={{ display: 'none' }} >
          <span className="text-muted" style={{ fontSize: '0.875rem' }}>Secure Checkout</span>
          <ShieldCheck size={18} className="text-primary" />
        </div>
        <a href="#pricing" style={{ padding: '0.5rem 1rem', borderRadius: '9999px', backgroundColor: 'var(--color-bg-card)', color: 'var(--color-text-main)', textDecoration: 'none', fontWeight: 600, border: '1px solid var(--color-border)' }}>Buy Now</a>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section className="section" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
    <div className="container grid md:grid-cols-1 lg:grid-cols-2 items-center gap-xl">
      <div className="flex-col gap-md" style={{ animation: 'fadeIn 0.5s ease-out forwards' }}>
        <div className="badge badge-urgent" style={{ width: 'fit-content', marginBottom: '1rem' }}>
          🔥 Limited Stock Available
        </div>
        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', lineHeight: 1.1 }}>
          Never Run Out of <br/><span className="text-primary">Battery Anywhere.</span>
        </h1>
        <p className="text-muted" style={{ fontSize: '1.25rem', marginBottom: '2rem', maxWidth: '480px' }}>
          The ultimate 20000mAh Solar Power Bank built for travelers, campers, and emergencies. Charge anytime, anywhere using the power of the sun.
        </p>
        
        <div className="flex items-center gap-md" style={{ marginBottom: '2rem' }}>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={20} fill="var(--color-primary)" className="text-primary" />)}
          </div>
          <span style={{ fontWeight: 600 }}>4.9/5 <span className="text-muted">(10,000+ Reviews)</span></span>
        </div>

        <a href="#pricing" className="btn btn-primary btn-large">
          Claim 50% Off Today
        </a>
      </div>
      
      <div className="flex justify-center" style={{ animation: 'fadeIn 0.8s ease-out forwards' }}>
        <img 
          src="/hero-image.png" 
          alt="Solar Power Bank" 
          className="img-glow"
          style={{ width: '100%', maxWidth: '500px', borderRadius: '1rem', objectFit: 'cover' }}
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div style={{ display: 'none', width: '100%', maxWidth: '500px', aspectRatio: '4/5', backgroundColor: 'var(--color-bg-card)', borderRadius: '1rem', border: '1px solid var(--color-border)', alignItems: 'center', justifyContent: 'center' }}>
          <Battery size={64} className="text-muted" />
        </div>
      </div>
    </div>
  </section>
);

const Features = () => {
  const features = [
    { icon: <Sun size={32} />, title: 'Solar Charging', desc: 'Harness the sun to recharge anywhere.' },
    { icon: <Battery size={32} />, title: '20000mAh Capacity', desc: 'Charge your phone up to 5-7 times on a single charge.' },
    { icon: <Zap size={32} />, title: 'Fast Charging', desc: '18W PD output charges to 50% in 30 mins.' },
    { icon: <Droplets size={32} />, title: 'Waterproof IP65', desc: 'Built for rain, dust, and drops.' },
    { icon: <Shield size={32} />, title: 'Dual USB Ports', desc: 'Charge two devices simultaneously safely.' },
    { icon: <Lightbulb size={32} />, title: 'LED Flashlight', desc: 'Bright dual-LED lights for emergencies.' },
  ];

  return (
    <section className="section" style={{ backgroundColor: 'var(--color-bg-card)' }}>
      <div className="container">
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Built for the <span className="text-primary">Extremes</span></h2>
          <p className="text-muted" style={{ fontSize: '1.125rem' }}>Packed with features to keep you connected.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {features.map((f, idx) => (
            <div key={idx} className="card flex-col gap-sm items-center text-center">
              <div style={{ padding: '1rem', backgroundColor: 'rgba(0, 223, 129, 0.1)', borderRadius: '50%', color: 'var(--color-primary)', marginBottom: '1rem' }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>{f.title}</h3>
              <p className="text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => (
  <section className="section">
    <div className="container grid lg:grid-cols-2 gap-xl items-center">
      <div className="flex-col gap-md">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>One Device. Endless Uses.</h2>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            { title: 'Perfect for Travel', desc: 'TSA-approved size fits right in your carry-on.' },
            { title: 'Outdoor Adventures', desc: 'Clip it to your backpack to charge while hiking.' },
            { title: 'Emergency Backup', desc: 'Be prepared for power outages at home.' }
          ].map((item, idx) => (
            <li key={idx} className="flex gap-md" style={{ alignItems: 'flex-start' }}>
              <CheckCircle2 size={24} className="text-primary" style={{ shrink: 0, marginTop: '4px' }} />
              <div>
                <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{item.title}</h4>
                <p className="text-muted">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <img 
          src="/showcase-1.png" 
          alt="Outdoor usage" 
          style={{ width: '100%', borderRadius: '1rem', objectFit: 'cover' }}
          className="img-glow"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div style={{ display: 'none', width: '100%', aspectRatio: '16/9', backgroundColor: 'var(--color-bg-card)', borderRadius: '1rem', border: '1px solid var(--color-border)', alignItems: 'center', justifyContent: 'center' }}>
          <Sun size={64} className="text-muted" />
        </div>
      </div>
    </div>
  </section>
);

const SocialProof = () => (
  <section className="section" style={{ backgroundColor: 'var(--color-bg-card)' }}>
    <div className="container">
      <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Loved by 10,000+ Customers</h2>
      <div className="grid lg:grid-cols-3 gap-lg">
        {[
          { name: 'Sarah M.', text: 'Took this on a 4-day camping trip and didn\'t have to plug into a wall once. The solar panel is surprisingly effective!', rating: 5 },
          { name: 'James T.', text: 'A lifesaver during our local power outage. Kept two phones and a tablet charged. The flashlight is super bright too.', rating: 5 },
          { name: 'Elena R.', text: 'Looks premium, feels durable. I leave it on my dashboard to charge while driving. Highly recommend for road trips.', rating: 4 },
        ].map((review, idx) => (
          <div key={idx} className="card">
            <div className="flex gap-sm" style={{ marginBottom: '1rem' }}>
              {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="var(--color-primary)" className="text-primary" />)}
            </div>
            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem' }}>"{review.text}"</p>
            <div className="flex items-center gap-md">
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {review.name.charAt(0)}
              </div>
              <span className="text-muted" style={{ fontWeight: 600 }}>{review.name}</span>
              <span className="badge" style={{ marginLeft: 'auto', fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>Verified</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="pricing" className="section">
    <div className="container flex-col items-center">
      <div className="card text-center" style={{ maxWidth: '600px', width: '100%', borderColor: 'var(--color-primary)', boxShadow: 'var(--shadow-glow)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: 'var(--color-primary)', color: 'var(--color-bg-dark)', padding: '0.5rem', fontWeight: 700, fontSize: '0.875rem' }}>
          ✨ FLASH SALE - 50% OFF TODAY
        </div>
        
        <div style={{ paddingTop: '2rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>EcoCharge™ Solar Bank</h2>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '1rem', marginBottom: '2rem' }}>
            <span className="text-muted" style={{ textDecoration: 'line-through', fontSize: '1.5rem', marginBottom: '4px' }}>$99.99</span>
            <span className="text-primary" style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1 }}>$49.99</span>
          </div>

          <div className="flex-col gap-sm items-center" style={{ marginBottom: '2rem' }}>
            <span className="flex items-center gap-sm"><Truck size={20} className="text-primary" /> Free Worldwide Shipping</span>
            <span className="flex items-center gap-sm"><ShieldCheck size={20} className="text-primary" /> 30-Day Money-Back Guarantee</span>
          </div>

          <button className="btn btn-primary btn-large" style={{ width: '100%', fontSize: '1.5rem', padding: '1.5rem' }}>
            Order Now - Save 50%
          </button>
          
          <div className="flex justify-center items-center gap-md" style={{ marginTop: '1.5rem', color: 'var(--color-text-muted)' }}>
            <CreditCard size={24} />
            <span style={{ fontSize: '0.875rem' }}>Secure 256-bit Encrypted Checkout</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const faqs = [
    { q: 'How long does the battery last?', a: 'Once fully charged, it holds enough power to charge a standard smartphone 5-7 times.' },
    { q: 'How long does it take to charge via solar?', a: 'Solar charging is designed as an emergency backup. Under direct sunlight, it can recover enough power for a phone charge in a few hours. For a full 0-100% charge, we recommend using the USB-C wall charger.' },
    { q: 'Is it fully waterproof?', a: 'It is IP65 rated, meaning it is protected from dust and low-pressure water jets from any direction. Perfect for rain, but do not submerge it.' },
  ];

  return (
    <section className="section" style={{ backgroundColor: 'var(--color-bg-card)' }}>
      <div className="container flex-col items-center">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Frequently Asked Questions</h2>
        <div style={{ width: '100%', maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => {
            const [isOpen, setIsOpen] = useState(false);
            return (
              <div key={idx} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
                <button 
                  onClick={() => setIsOpen(!isOpen)} 
                  style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', color: 'var(--color-text-main)', fontSize: '1.25rem', fontWeight: 600, textAlign: 'left', cursor: 'pointer', padding: '1rem 0' }}
                >
                  {faq.q}
                  {isOpen ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-primary" />}
                </button>
                {isOpen && <p className="text-muted" style={{ paddingBottom: '1rem', lineHeight: 1.6 }}>{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer style={{ padding: '3rem 0', textAlign: 'center', backgroundColor: 'var(--color-bg-dark)', borderTop: '1px solid var(--color-border)' }}>
    <div className="container">
      <div className="flex justify-center items-center gap-sm" style={{ marginBottom: '1.5rem' }}>
        <Sun className="text-primary" size={24} />
        <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>EcoCharge.</span>
      </div>
      <p className="text-muted" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem' }}>Stay Charged Anywhere.</p>
      <p className="text-muted" style={{ fontSize: '0.875rem' }}>© 2026 EcoCharge Ltd. All rights reserved.</p>
    </div>
  </footer>
);

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Features />
        <Benefits />
        <SocialProof />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
