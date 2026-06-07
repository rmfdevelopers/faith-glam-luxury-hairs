'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  ShoppingBag, 
  Gem, 
  Zap, 
  Globe, 
  Phone, 
  Instagram, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ArrowRight, 
  CheckCheck, 
  Loader2, 
  ImageOff,
  Star,
  Users,
  Award,
  Truck
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: glassmorphic
// Divider Style: D-QUOTE
// Typography Personality: oversized

const brief = {
  "brand": {
    "name": "Faith Glam Luxury Hairs",
    "tagline": "The Crown You Never Take Off",
    "description": "Lagos' premier destination for high-end wholesale human hair, specializing in flawless bone straight, bouncy curls, and signature pixie cuts.",
    "industry": "beauty",
    "region": "nigeria"
  },
  "contact": {
    "whatsapp": "2348025873130",
    "instagram": "faithglam_hairs_",
    "address": "30 Hughe Street Alagomeji Yaba, Lagos Nigeria"
  },
  "heroImage": {
    "url": "https://images.unsplash.com/photo-1481834115675-1847df0093ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  }
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1481834115675-1847df0093ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  gallery: [
    "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1633681121751-e4a0392602b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1706629503650-cade709d15e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1633681926053-9074b76e21a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  ]
};

const products = [
  { name: "Elite Bone Straight", description: "Double drawn, ultra-sleek bundles with a mirror-like shine and zero shedding.", price: "₦850,000", image: "https://images.unsplash.com/photo-1663582816158-42354522fe15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
  { name: "Signature Pixie Curl", description: "Short, sassy, and sophisticated curls that maintain their bounce and shape.", price: "₦125,000", image: "https://images.unsplash.com/photo-1611432579699-484f7990b127?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
  { name: "Premium Bouncy Curls", description: "Voluminous, thick waves that offer an effortless editorial look for any occasion.", price: "₦450,000", image: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
  { name: "Luxe Deep Wave", description: "Rich, defined water-pattern waves sourced from the finest single donors.", price: "₦320,000", image: "https://images.unsplash.com/photo-1763037152103-ebd326bbf690?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" }
];

const features = [
  { title: "Ethical Sourcing", description: "Every strand is ethically sourced from single donors to ensure cuticle alignment.", icon: Gem },
  { title: "Wholesale Access", description: "Competitive pricing for salon owners and luxury hair entrepreneurs across Nigeria.", icon: ShoppingBag },
  { title: "Heat Resistant", description: "Our hairs maintain integrity and luster even after repeated styling and heat.", icon: Zap },
  { title: "Global Shipping", description: "From our Yaba boutique to your doorstep, anywhere in the world.", icon: Globe }
];

const stats = [
  { number: "10k+", label: "Queens Styled" },
  { number: "100%", label: "Human Hair" },
  { number: "24h", label: "Lagos Delivery" }
];

const testimonials = [
  { name: "Oluwatoyin Adeleke", role: "CEO, Toyin Styles", text: "The bone straight is actually like silk. I've had mine for two years and it still looks brand new." },
  { name: "Chiamaka Nnamdi", role: "Professional Stylist", text: "Best wholesale prices in Lagos. Their bouncy curls are consistent and the customer service is top-notch." },
  { name: "Fatima Yusuf", role: "Influencer", text: "Finally found a pixie curl that doesn't lose its shape. Faith Glam is the only place I trust." }
];

// --- HOOKS ---

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsVisible(true); }, { threshold });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

const useTypewriter = (text: string, speed = 55) => {
  const [display, setDisplay] = useState('');
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) { setDisplay(prev => prev + text.charAt(i)); i++; }
      else clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return display;
};

// --- COMPONENTS ---

function SafeImage({ src, alt, fill, width, height, className, priority }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number; className?: string; priority?: boolean;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-900 ${className}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} fill={fill} width={!fill ? (width ?? 800) : undefined} height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority} onError={() => setError(true)} />
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'bg-primary/95 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-accent flex items-center justify-center font-heading font-black text-primary text-xl">F</div>
          <span className="font-heading font-black text-white text-xl tracking-tighter uppercase hidden sm:block">Faith Glam</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {['Collection', 'Gallery', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-white/70 hover:text-accent text-sm font-medium tracking-widest uppercase transition-colors">
              {item}
            </a>
          ))}
          <a href={`https://wa.me/${brief.contact.whatsapp}`} className="bg-accent text-primary px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-all">
            Shop Collection
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-primary z-[200] transition-transform duration-500 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent flex items-center justify-center font-heading font-black text-primary">F</div>
            <span className="font-heading font-black text-white uppercase">Faith Glam</span>
          </div>
          <button onClick={() => setMobileOpen(false)}><X size={32} /></button>
        </div>
        <div className="p-8 space-y-8">
          {['Collection', 'Gallery', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileOpen(false)} className="block text-4xl font-heading font-black text-white">
              {item}
            </a>
          ))}
          <a href={`https://wa.me/${brief.contact.whatsapp}`} className="block w-full text-center bg-accent text-primary py-4 rounded-xl font-bold text-lg">
            Shop Collection
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const typedText = useTypewriter("FAITH GLAM LUXE");
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center bg-primary px-6 overflow-hidden relative">
      <div className="absolute inset-0 opacity-15 grayscale pointer-events-none">
         <SafeImage src={IMAGES.hero} alt="Luxury Background" fill className="object-cover" />
      </div>
      
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto w-full pt-20">
        <h1 className="font-heading text-[15vw] md:text-[10vw] font-black text-white leading-[0.8] tracking-tighter uppercase italic drop-shadow-2xl">
          {typedText}<span className="text-accent animate-pulse">_</span>
        </h1>
        <div className="mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-10 border-t border-white/10 pt-10">
          <div className="max-w-xl">
            <p className="text-accent font-mono text-xs tracking-[0.5em] uppercase mb-4">Lagos • Luxury • Lifestyle</p>
            <p className="text-white/50 text-xl md:text-2xl leading-relaxed font-light">
              {brief.brand.description}
            </p>
          </div>
          <a href="#products" className="bg-accent text-primary px-12 py-5 font-black text-lg
            shadow-[8px_8px_0px_rgba(255,255,255,0.1)]
            hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_rgba(255,255,255,0.1)]
            transition-all duration-300 shrink-0 uppercase tracking-widest">
            Explore Collection
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionDivider() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div ref={ref as any} className="py-24 px-8 text-center bg-accent/5 border-y border-accent/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--accent)/5,transparent_70%)]" />
      <p className={`relative font-heading text-4xl md:text-7xl font-black text-white max-w-4xl mx-auto leading-none transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        &ldquo;{brief.brand.tagline}&rdquo;
      </p>
      <p className="relative text-white/20 mt-8 text-xs tracking-[0.8em] uppercase">{brief.brand.name}</p>
    </div>
  );
}

function Features() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="features" ref={ref as any} className="py-32 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-heading text-6xl font-black text-primary mb-20 leading-[0.9]">THE FAITH GLAM<br />STANDARD</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`md:col-span-2 bg-primary rounded-[2.5rem] p-12 border border-white/5 flex flex-col justify-between group min-h-[400px] transition-all duration-700 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Gem className="text-accent" size={32} />
            </div>
            <div>
              <h3 className="font-heading text-5xl font-black text-white leading-tight">{features[0].title}</h3>
              <p className="text-white/40 mt-4 text-xl max-w-md">{features[0].description}</p>
            </div>
          </div>
          <div className="grid grid-rows-2 gap-6">
            {features.slice(1, 3).map((f, i) => (
              <div key={i} className={`bg-white rounded-[2rem] p-10 border border-primary/5 flex flex-col justify-between transition-all duration-700 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <f.icon className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary">{f.title}</h3>
                  <p className="text-primary/50 text-sm mt-2">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="gallery" ref={ref as any} className="py-32 px-6 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <h2 className="font-heading text-6xl font-black text-white leading-[0.9]">THE GLAMOUR<br />GALLERY</h2>
          <p className="text-white/40 max-w-xs text-lg">Seeing is believing. Explore the Faith Glam luxury lifestyle.</p>
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {IMAGES.gallery.map((src, i) => (
            <div key={i} style={{ transitionDelay: `${i * 100}ms` }} className={`break-inside-avoid group relative rounded-3xl overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-md'}`}>
              <SafeImage src={src} alt={`Gallery ${i + 1}`} className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="collection" ref={ref as any} className="py-32 px-6 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-40">
        {products.map((p, i) => (
          <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-32`}>
            <div className={`w-full md:w-1/2 relative transition-all duration-1000 ease-out overflow-hidden ${isVisible ? 'max-w-full opacity-100' : 'max-w-0 opacity-0'}`}>
              <div className="aspect-[4/5] relative rounded-[3rem] overflow-hidden shadow-2xl group border border-white/5">
                <SafeImage src={p.image} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
            </div>
            <div className={`w-full md:w-1/2 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <span className="font-mono text-accent text-sm font-bold tracking-[0.4em] uppercase mb-6 block">
                0{i + 1} — BOUTIQUE EXCLUSIVE
              </span>
              <h3 className="font-heading text-6xl md:text-8xl font-black text-white leading-none tracking-tighter mb-8">{p.name}</h3>
              <p className="text-white/40 text-xl md:text-2xl leading-relaxed font-light mb-10">{p.description}</p>
              <div className="flex items-center gap-8">
                <span className="text-4xl font-heading font-black text-accent">{p.price}</span>
                <a href={`https://wa.me/${brief.contact.whatsapp}`} className="flex items-center gap-3 bg-white/5 border border-white/10 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-primary transition-all">
                  Order Now <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="about" ref={ref as any} className="py-32 px-6 bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="font-heading text-6xl font-black text-primary mb-10 leading-[0.9]">OUR LEGACY OF<br />BEAUTY</h2>
          <p className="text-primary/60 text-xl leading-relaxed mb-12">
            Located in the heart of Alagomeji, Faith Glam Luxury Hairs began with a simple mission: to provide Nigerian women with hair that doesn&apos;t just look good, but feels like a second skin. 
            <br /><br />
            We specialize in wholesale luxury, empowering entrepreneurs to build their own empires with our premium textures. Sharp delivery, nationwide — we bring the glam to you.
          </p>
          <div className="grid grid-cols-3 gap-8 border-t border-primary/10 pt-10">
            {stats.map((s, i) => (
              <div key={i} style={{ transitionDelay: `${i * 150}ms` }} className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <p className="font-heading text-4xl font-black text-primary">{s.number}</p>
                <p className="text-primary/40 text-xs uppercase tracking-widest mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[600px] rounded-[3rem] overflow-hidden shadow-3xl">
           <SafeImage src={IMAGES.gallery[3]} alt="Boutique" fill className="object-cover" />
           <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="testimonials" ref={ref as any} className="py-32 px-6 bg-accent/5">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-heading text-6xl font-black text-white mb-20">THE GLAM DIARY</h2>
        <div className="space-y-8">
          {testimonials.map((t, i) => (
            <div key={i} className={`group relative py-12 px-10 rounded-[2.5rem] border border-white/5 bg-primary/40 backdrop-blur-xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${i * 200}ms` }}>
              <div className="flex justify-center gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(n => <Star key={n} size={14} fill="var(--accent)" className="text-accent" />)}
              </div>
              <p className="text-white/80 text-2xl md:text-3xl leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-10 flex flex-col items-center">
                <p className="font-heading font-black text-white text-xl uppercase tracking-tighter">{t.name}</p>
                <p className="text-accent text-xs font-bold tracking-[0.3em] uppercase mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <section id="contact" ref={ref as any} className="py-32 px-6 bg-primary">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-accent font-mono text-xs tracking-[0.5em] uppercase mb-6 opacity-60">Connect With Us</p>
        <h2 className="font-heading text-6xl font-black text-white mb-6 leading-none">VISIT THE SHOWROOM</h2>
        <p className="text-white/40 mb-16 text-xl font-light">Join the elite list of women who trust Faith Glam for their crowning glory.</p>
        
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {sent ? (
            <div className="bg-accent/10 border border-accent/20 p-16 rounded-[3rem] animate-scaleIn">
              <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center mx-auto mb-8">
                <CheckCheck size={48} className="text-primary" />
              </div>
              <h3 className="font-heading text-4xl font-black text-white mb-4">Message Received</h3>
              <p className="text-white/60 text-lg">Thank you for reaching out. A hair consultant will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 focus:border-accent outline-none transition-all" />
                <input type="email" placeholder="Email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 focus:border-accent outline-none transition-all" />
              </div>
              <input type="text" placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 focus:border-accent outline-none transition-all" />
              <textarea rows={5} placeholder="How can we glam you today?" required value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 focus:border-accent outline-none transition-all resize-none" />
              <button type="submit" disabled={loading}
                className="w-full bg-accent text-primary py-6 rounded-2xl font-black text-lg hover:brightness-110 transition-all flex justify-center items-center gap-3">
                {loading ? <Loader2 className="animate-spin" /> : <>Send Inquiry <ArrowRight /></>}
              </button>
            </form>
          )}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center">
            <Instagram className="text-accent mb-4" size={24} />
            <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Follow</p>
            <a href={`https://instagram.com/${brief.contact.instagram}`} className="text-white font-bold">@{brief.contact.instagram}</a>
          </div>
          <div className="flex flex-col items-center">
            <Phone className="text-accent mb-4" size={24} />
            <p className="text-white/40 text-xs uppercase tracking-widest mb-1">WhatsApp</p>
            <a href={`https://wa.me/${brief.contact.whatsapp}`} className="text-white font-bold">{brief.contact.whatsapp}</a>
          </div>
          <div className="flex flex-col items-center">
            <MapPin className="text-accent mb-4" size={24} />
            <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Visit</p>
            <p className="text-white font-bold text-sm max-w-[200px]">{brief.contact.address}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-20 px-6 bg-primary border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-accent flex items-center justify-center font-heading font-black text-primary text-2xl">F</div>
          <div>
            <p className="font-heading font-black text-white text-xl leading-none">FAITH GLAM</p>
            <p className="text-accent text-[10px] tracking-[0.4em] uppercase mt-1">Luxury Hairs</p>
          </div>
        </div>
        
        <div className="flex gap-8">
          <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="#" className="text-white/40 hover:text-white transition-colors"><Phone size={20} /></a>
          <a href="#" className="text-white/40 hover:text-white transition-colors"><Mail size={20} /></a>
        </div>

        <p className="text-white/20 text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} Faith Glam Luxury Hairs. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <main className="bg-primary">
      <Nav />
      <Hero />
      <SectionDivider />
      <Features />
      <Gallery />
      <Products />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}