"use client";

import { type FormEvent, type ReactNode, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, Mail, Menu, MessageCircle, Phone, Send } from "lucide-react";
import { SalveteLockup } from "./brand";

export const CONTACT_EMAIL = "salveteconcierge@gmail.com";
export const CONTACT_PHONE = "+2349133108566";
export const CONTACT_PHONE_DISPLAY = "0913 310 8566";
export const CONTACT_INTRO = "Hi Salvete, I would like to learn more about creating a digital concierge for my property.";

export function emailHref(subject = "I would like to learn more about Salvete", body = CONTACT_INTRO) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function whatsappHref(message = CONTACT_INTRO) {
  return `https://wa.me/${CONTACT_PHONE.replace("+", "")}?text=${encodeURIComponent(message)}`;
}

export function useMarketingMotion() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".marketing-reveal"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("in-view"));
      return;
    }
    elements.forEach((element) => element.classList.add("reveal-ready"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -7% 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

type MarketingShellProps = {
  active?: "home" | "product" | "operators" | "contact";
  onDemo?: () => void;
  children: ReactNode;
};

const routes = [
  { id: "product", href: "/product", label: "Product" },
  { id: "operators", href: "/for-operators", label: "For operators" },
  { id: "contact", href: "/contact", label: "Contact" },
] as const;

function DemoLink({ className, onDemo, children = "Try the live demo" }: { className?: string; onDemo?: () => void; children?: ReactNode }) {
  return onDemo
    ? <button className={className} onClick={onDemo}>{children}</button>
    : <Link className={className} href="/#demo" prefetch>{children}</Link>;
}

export function MarketingShell({ active = "home", onDemo, children }: MarketingShellProps) {
  useMarketingMotion();
  return (
    <div className="pitch-page marketing-site">
      <a className="skip-link" href="#pitch-main">Skip to main content</a>
      <header className="pitch-nav marketing-header">
        <Link className="pitch-wordmark" href="/" aria-label="Salvete home" prefetch><SalveteLockup /></Link>
        <nav className="marketing-desktop-nav" aria-label="Main navigation">
          {routes.map((route) => <Link key={route.id} href={route.href} prefetch aria-current={active === route.id ? "page" : undefined}>{route.label}</Link>)}
        </nav>
        <details className="marketing-mobile-menu">
          <summary aria-label="Open navigation"><Menu size={20} /><span>Menu</span></summary>
          <nav aria-label="Mobile navigation">
            <Link href="/" prefetch aria-current={active === "home" ? "page" : undefined}>Home</Link>
            {routes.map((route) => <Link key={route.id} href={route.href} prefetch aria-current={active === route.id ? "page" : undefined}>{route.label}</Link>)}
          </nav>
        </details>
        <DemoLink className="pitch-nav-cta" onDemo={onDemo} />
      </header>
      <main id="pitch-main">{children}</main>
      <MarketingFooter onDemo={onDemo} />
    </div>
  );
}

export function MarketingFooter({ onDemo }: { onDemo?: () => void }) {
  return (
    <footer className="pitch-footer">
      <div className="pitch-footer-top">
        <div className="pitch-footer-brand">
          <Link className="pitch-wordmark" href="/" prefetch><SalveteLockup /></Link>
          <p>Hospitality technology for more thoughtful stays and better organised operations.</p>
        </div>
        <Link className="pitch-footer-cta" href="/contact" prefetch>
          <span>PLANNING A BETTER GUEST JOURNEY?</span>
          <strong>Let&apos;s shape it together.</strong>
          <ChevronRight aria-hidden="true" />
        </Link>
      </div>
      <div className="pitch-footer-directory">
        <div className="pitch-footer-column">
          <span>EXPLORE</span>
          <Link href="/product" prefetch>Product</Link>
          <Link href="/for-operators" prefetch>For operators</Link>
          <Link href="/contact" prefetch>Contact</Link>
        </div>
        <div className="pitch-footer-column">
          <span>EXPERIENCE</span>
          <DemoLink onDemo={onDemo}>Live demo</DemoLink>
          <Link href="/#access" prefetch>Explore as a guest</Link>
          <Link href="/#manager" prefetch>View as a manager</Link>
        </div>
        <div className="pitch-footer-column pitch-footer-contact">
          <span>CONTACT</span>
          <a href={emailHref()}>{CONTACT_EMAIL}</a>
          <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE_DISPLAY}</a>
          <a href={whatsappHref()} target="_blank" rel="noreferrer">Start on WhatsApp</a>
        </div>
      </div>
      <div className="pitch-footer-bottom">
        <span>© {new Date().getFullYear()} Salvete</span>
        <span>Made for modern hospitality in Lagos and beyond.</span>
        <a href="https://salvete.xyz">salvete.xyz</a>
      </div>
    </footer>
  );
}

export function ContactPanel({ compact = false }: { compact?: boolean }) {
  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const business = String(form.get("business") || "").trim();
    const email = String(form.get("email") || "").trim();
    const properties = String(form.get("properties") || "Not specified");
    const interest = String(form.get("interest") || "Digital concierge");
    const note = String(form.get("message") || "").trim();
    const preferred = String(form.get("preferred") || "email");
    const message = [CONTACT_INTRO, "", `Name: ${name}`, `Business: ${business}`, `Email: ${email}`, `Number of properties: ${properties}`, `I am interested in: ${interest}`, note ? `Anything else: ${note}` : ""].filter(Boolean).join("\n");
    if (preferred === "whatsapp") {
      const opened = window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
      if (!opened) window.location.href = whatsappHref(message);
      return;
    }
    window.location.href = emailHref(`Salvete enquiry from ${business || name}`, message);
  }

  return (
    <section className={`pitch-contact ${compact ? "pitch-contact-compact" : ""}`}>
      <div className="pitch-contact-copy">
        <span className="pitch-kicker"><span />LET&apos;S BUILD YOUR GUEST EXPERIENCE</span>
        <h2>Curious what Salvete could look like for <em>your properties?</em></h2>
        <p>Tell us a little about your operation and what you want to improve. We&apos;ll start with the guest journey, your current workflow and the clearest opportunities for your business.</p>
        <div className="pitch-contact-links">
          <a href={emailHref()}><Mail size={19}/><span><small>EMAIL</small>{CONTACT_EMAIL}</span></a>
          <a href={`tel:${CONTACT_PHONE}`}><Phone size={19}/><span><small>CALL</small>{CONTACT_PHONE_DISPLAY}</span></a>
          <a href={whatsappHref()} target="_blank" rel="noreferrer"><MessageCircle size={19}/><span><small>WHATSAPP</small>Start a conversation</span></a>
        </div>
      </div>
      {!compact && <form className="pitch-inquiry-form" onSubmit={submitInquiry}>
        <div className="pitch-form-heading"><span>REQUEST A CONVERSATION</span><strong>Tell us about your property.</strong></div>
        <div className="pitch-form-grid">
          <label><span>Your name</span><input name="name" autoComplete="name" required placeholder="Your name" /></label>
          <label><span>Business or property name</span><input name="business" autoComplete="organization" required placeholder="Your hospitality brand" /></label>
          <label className="full"><span>Email address</span><input name="email" type="email" autoComplete="email" required placeholder="you@yourbusiness.com" /></label>
          <label><span>Number of properties</span><select name="properties" defaultValue="1–2"><option>1–2</option><option>3–10</option><option>11–30</option><option>31+</option></select></label>
          <label><span>Main interest</span><select name="interest" defaultValue="A tailored digital concierge"><option>A tailored digital concierge</option><option>Guest services and revenue</option><option>Manager workflows</option><option>Analytics and reporting</option><option>A complete hospitality system</option></select></label>
          <label className="full"><span>What would you like to improve?</span><textarea name="message" rows={4} maxLength={1200} placeholder="Repeat guest questions, service requests, upselling, team response…" /></label>
          <label className="full"><span>Send this enquiry through</span><select name="preferred" defaultValue="email"><option value="email">Email</option><option value="whatsapp">WhatsApp</option></select></label>
        </div>
        <button className="pitch-button primary" type="submit">Prepare my enquiry <Send size={17}/></button>
        <small>Your chosen email or WhatsApp app will open with the details already filled in. Nothing is submitted until you send it.</small>
      </form>}
    </section>
  );
}

export function MarketingClose({ title, text, onDemo }: { title: ReactNode; text: string; onDemo?: () => void }) {
  return (
    <section className="marketing-close marketing-reveal">
      <div><span className="pitch-kicker"><span />SEE IT IN CONTEXT</span><h2>{title}</h2><p>{text}</p></div>
      <div className="marketing-close-actions"><DemoLink className="pitch-button primary" onDemo={onDemo} /><Link className="pitch-button quiet" href="/contact" prefetch>Discuss your property</Link></div>
    </section>
  );
}
