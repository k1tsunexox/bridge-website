"use client";

import {
  ArrowRight,
  BellSimple,
  Buildings,
  CalendarCheck,
  CaretDown,
  Check,
  DownloadSimple,
  Fingerprint,
  Heartbeat,
  IdentificationCard,
  List,
  MapPin,
  QrCode,
  ShieldCheck,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import { useState } from "react";

const features = [
  { icon: IdentificationCard, title: "One digital identity", text: "Keep your verified profile and essential records ready whenever you need them." },
  { icon: Buildings, title: "Services in one place", text: "Find and access participating public and community services without the runaround." },
  { icon: CalendarCheck, title: "Simple applications", text: "Submit requests, track progress, and receive updates from a single, clear dashboard." },
  { icon: BellSimple, title: "Timely notifications", text: "Get helpful reminders and important announcements relevant to you and your community." },
  { icon: MapPin, title: "Nearby assistance", text: "Discover service centers, programs, and support available near your current location." },
  { icon: ShieldCheck, title: "Private by design", text: "Your information is protected with secure access and privacy-first controls." },
];

const faqs = [
  ["What is BRIDGE?", "BRIDGE is a simple mobile hub that helps you discover services, manage requests, receive updates, and keep important information accessible in one secure place."],
  ["Is BRIDGE free to use?", "Yes. Downloading the app and accessing its core services is free. Standard mobile data charges from your network provider may apply."],
  ["How is my information protected?", "BRIDGE uses secure authentication and privacy-first practices. You stay in control of your account and the information you choose to share."],
  ["What do I need to create an account?", "You’ll need a mobile number or email address. Some services may ask for additional verification before they can be accessed."],
  ["Can I use BRIDGE on any phone?", "BRIDGE is designed for recent Android and iOS devices. Exact operating-system requirements will be listed on each app store."],
];

function PhoneMockup() {
  return (
    <div className="phone-wrap" aria-hidden="true">
      <div className="phone glow-phone">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="app-top"><span className="mini-logo">B</span><BellSimple size={18} /></div>
          <p className="hello">Good morning,</p><h3>Maria 👋</h3>
          <div className="id-card"><span>BRIDGE ID</span><QrCode size={56} weight="duotone"/><strong>Maria Santos</strong><small>Verified account</small></div>
          <div className="screen-label"><strong>Quick services</strong><span>See all</span></div>
          <div className="quick-grid">
            <div><Heartbeat/><span>Health</span></div><div><IdentificationCard/><span>Records</span></div><div><CalendarCheck/><span>Bookings</span></div><div><Buildings/><span>Services</span></div>
          </div>
          <div className="notice"><Sparkle weight="fill"/><span><strong>Community update</strong><small>New services are available near you</small></span></div>
        </div>
      </div>
      <div className="float-card float-secure"><span className="float-icon"><ShieldCheck weight="fill" /></span><span><strong>Secure & verified</strong><small>Your data stays protected</small></span></div>
      <div className="float-card float-easy"><span className="float-icon"><Check weight="bold" /></span><span><strong>Request submitted</strong><small>Track it anytime</small></span></div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="nav-shell">
        <a className="brand" href="#top" aria-label="BRIDGE home"><span className="brand-mark">B</span><span>BRIDGE</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#features" onClick={closeMenu}>Features</a><a href="#how" onClick={closeMenu}>How it works</a><a href="#faq" onClick={closeMenu}>FAQ</a>
          <a className="nav-download" href="#download" onClick={closeMenu}>Download app <ArrowRight weight="bold" /></a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X/> : <List/>}</button>
      </header>

      <section className="hero" id="top">
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="hero-copy">
          <div className="eyebrow"><span><Sparkle weight="fill"/></span>Built for everyday life</div>
          <h1>Everything you need,<br/><em>right within reach.</em></h1>
          <p>BRIDGE brings essential services, important updates, and your digital identity together in one simple, secure app.</p>
          <div className="hero-actions"><a className="button primary" href="#download"><DownloadSimple weight="bold"/> Download the app</a><a className="button ghost" href="#how">See how it works <ArrowRight weight="bold"/></a></div>
          <div className="trust-row"><div className="avatars"><span>MS</span><span>JL</span><span>AK</span></div><div><div className="stars">★★★★★</div><small>Made for every Filipino</small></div></div>
        </div>
        <PhoneMockup />
      </section>

      <section className="logos"><span>One app connecting you to</span><div><b>HEALTH</b><b>IDENTITY</b><b>COMMUNITY</b><b>SERVICES</b><b>OPPORTUNITIES</b></div></section>

      <section className="section features" id="features">
        <div className="section-heading"><span className="kicker">ONE APP. MORE POSSIBILITIES.</span><h2>Less searching.<br/>More <em>getting things done.</em></h2><p>BRIDGE removes the complexity from everyday services, so you can focus on what matters.</p></div>
        <div className="feature-grid">{features.map(({icon: Icon,title,text}, i) => <article className={`feature-card feature-${i+1}`} key={title}><span className="feature-icon"><Icon weight="duotone"/></span><h3>{title}</h3><p>{text}</p><span className="feature-num">0{i+1}</span></article>)}</div>
      </section>

      <section className="section how" id="how">
        <div className="how-visual"><div className="rings"><div className="center-logo">B</div><span className="ring-icon r1"><Fingerprint/></span><span className="ring-icon r2"><Buildings/></span><span className="ring-icon r3"><BellSimple/></span></div></div>
        <div className="how-copy"><span className="kicker">HOW IT WORKS</span><h2>From download to done<br/>in <em>three simple steps.</em></h2>
          <div className="steps"><div><span>1</span><section><h3>Download and create your account</h3><p>Get BRIDGE on your phone and sign up in just a few minutes.</p></section></div><div><span>2</span><section><h3>Verify your profile</h3><p>Secure your identity once to unlock relevant services and features.</p></section></div><div><span>3</span><section><h3>Explore and get things done</h3><p>Find services, submit requests, and stay updated—all in one place.</p></section></div></div>
          <a href="#download" className="text-link">Get started today <ArrowRight weight="bold"/></a>
        </div>
      </section>

      <section className="section faq" id="faq"><div className="faq-intro"><span className="kicker">QUESTIONS, ANSWERED</span><h2>Good to know.</h2><p>Everything you need to know before getting started with BRIDGE.</p><div className="help-card"><span>Still have questions?</span><strong>We’re here to help.</strong><a href="mailto:hello@bridge.ph">Contact support <ArrowRight/></a></div></div><div className="accordion">{faqs.map(([q,a],i)=><div className={`faq-item ${openFaq===i?"active":""}`} key={q}><button onClick={()=>setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{q}</span><CaretDown/></button><div className="faq-answer"><p>{a}</p></div></div>)}</div></section>

      <section className="download" id="download"><div className="download-glow"/><div className="download-copy"><span className="kicker light">YOUR EVERYDAY, MADE EASIER</span><h2>Ready to cross the bridge?</h2><p>Join a simpler, more connected way to access the services that matter.</p><div className="store-buttons"><a href="#" aria-label="Download on the App Store"><span className="store-symbol">●</span><span><small>Download on the</small><strong>App Store</strong></span></a><a href="#" aria-label="Get it on Google Play"><span className="play-symbol">▶</span><span><small>GET IT ON</small><strong>Google Play</strong></span></a></div><small className="availability">Free to download · Available on iOS and Android</small></div><div className="download-phone"><PhoneMockup/></div></section>

      <footer><div className="footer-top"><div><a className="brand footer-brand" href="#top"><span className="brand-mark">B</span><span>BRIDGE</span></a><p>Connecting people to the services and opportunities that move life forward.</p></div><div className="footer-links"><div><strong>Explore</strong><a href="#features">Features</a><a href="#how">How it works</a><a href="#faq">FAQ</a></div><div><strong>Support</strong><a href="mailto:hello@bridge.ph">Help center</a><a href="mailto:hello@bridge.ph">Contact us</a><a href="#">Privacy</a></div></div></div><div className="footer-bottom"><span>© 2026 BRIDGE. All rights reserved.</span><span>Made with care for the Philippines 🇵🇭</span></div></footer>
    </main>
  );
}
