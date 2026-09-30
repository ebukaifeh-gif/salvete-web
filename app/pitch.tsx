"use client";

import { useEffect, type FormEvent } from "react";

import {
  BookOpen,
  ChartNoAxesCombined,
  Building2,
  Check,
  ChevronRight,
  CircleCheck,
  Clock3,
  CreditCard,
  LayoutDashboard,
  Mail,
  MessageCircle,
  Paintbrush,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Wifi,
  Wrench,
} from "lucide-react";
import { SalveteLockup, WelcomeLoop } from "./brand";

type PitchPageProps = {
  onDemo: () => void;
  onGuest: () => void;
  onManager: () => void;
  onAnalytics: () => void;
};

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const CONTACT_EMAIL = "salveteconcierge@gmail.com";
const CONTACT_PHONE = "+2349133108566";
const CONTACT_PHONE_DISPLAY = "0913 310 8566";
const CONTACT_INTRO = "Hi Salvete, I would like to learn more about creating a digital concierge for my property.";

function emailHref(subject = "I would like to learn more about Salvete", body = CONTACT_INTRO) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function whatsappHref(message = CONTACT_INTRO) {
  return `https://wa.me/${CONTACT_PHONE.replace("+", "")}?text=${encodeURIComponent(message)}`;
}

export default function PitchPage({ onDemo, onGuest, onManager, onAnalytics }: PitchPageProps) {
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
    const message = [
      "Hi Salvete, I would like to learn more about creating a digital concierge for my property.",
      "",
      `Name: ${name}`,
      `Business: ${business}`,
      `Email: ${email}`,
      `Number of properties: ${properties}`,
      `I am interested in: ${interest}`,
      note ? `Anything else: ${note}` : "",
    ].filter(Boolean).join("\n");

    if (preferred === "whatsapp") {
      const opened = window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
      if (!opened) window.location.href = whatsappHref(message);
      return;
    }
    window.location.href = emailHref(`Salvete enquiry from ${business || name}`, message);
  }

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(
      ".pitch-page section:not(.pitch-hero), .pitch-bento article, .pitch-tailored-grid article, .pitch-comparison article, .pitch-data-signal"
    ));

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
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pitch-page">
      <a className="skip-link" href="#pitch-main">Skip to main content</a>

      <header className="pitch-nav">
        <button className="pitch-wordmark" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Salvete home">
          <SalveteLockup />
        </button>
        <nav aria-label="Sales page navigation">
          <button onClick={() => scrollTo("how-it-works")}>How it works</button>
          <button onClick={() => scrollTo("business-case")}>Business value</button>
          <button onClick={() => scrollTo("analytics")}>Analytics</button>
          <button onClick={() => scrollTo("tailored")}>Tailored to you</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
        <button className="pitch-nav-cta" onClick={onDemo}>Try the live concierge</button>
      </header>

      <main id="pitch-main">
        <section className="pitch-hero">
          <div className="pitch-hero-copy">
            <span className="pitch-kicker"><span />THE DIGITAL LAYER FOR EXCEPTIONAL STAYS</span>
            <h1>A better stay starts <em>before</em> the door opens.</h1>
            <p className="pitch-lede">Give every guest one beautifully branded place for arrival details, stay information, useful extras and support—while your team spends less time repeating the same answers.</p>
            <div className="pitch-actions">
              <button className="pitch-button primary" onClick={onDemo}>Experience Aster House</button>
              <button className="pitch-button quiet" onClick={() => scrollTo("how-it-works")}>See how it works</button>
            </div>
            <div className="pitch-proof-row" aria-label="Key product attributes">
              <span><Check size={15} />No app download</span>
              <span><Check size={15} />Your brand, not ours</span>
              <span><Check size={15} />Works alongside WhatsApp</span>
            </div>
          </div>

          <div className="concierge-showcase" aria-label="Preview of the Aster House guest concierge">
            <div className="showcase-caption"><span>ASTER HOUSE</span><span>THE GUEST EXPERIENCE</span></div>
            <div className="showcase-halo" aria-hidden="true" />
            <div className="concierge-device">
              <div className="device-screen">
                <div className="device-status" aria-hidden="true"><span>9:41</span><i className="device-island"/><span className="device-connectivity"><Wifi size={13}/><i/></span></div>
                <div className="device-brand"><span className="device-monogram">AH</span><span>ASTER HOUSE<small>YOUR STAY, THOUGHTFULLY CONNECTED</small></span><span className="device-avatar">AO</span></div>
                <div className="device-welcome"><span>MAKE YOURSELF AT HOME</span><h2>Hello, Ada<span>.</span></h2><p>A little space. A slower pace. All yours.</p></div>
                <div className="device-suite"><img src="/images/bedroom.webp" alt="Sunlit bedroom in the fictional Amber Suite"/><div><span>YOUR HOME IN LAGOS</span><h3>The Amber Suite</h3></div><span className="device-suite-tag">YOUR STAY</span></div>
                <div className="device-dates"><div><span>CHECK-IN</span><strong>17 Oct<small>2:00 PM</small></strong></div><i/><div><span>CHECKOUT</span><strong>20 Oct<small>11:00 AM</small></strong></div><b>3<small>NIGHTS</small></b></div>
                <div className="device-shortcuts" aria-label="Available guest tools"><span><Wifi size={19}/>Connect</span><span><BookOpen size={19}/>Stay guide</span><span><MessageCircle size={19}/>Your host</span></div>
                <div className="device-extra"><img src="/images/kitchen.webp" alt="Kitchen prepared for a guest arrival"/><div><span>A LITTLE EXTRA</span><strong>Arrive to a full fridge.</strong><p>Your essentials, already waiting.</p></div><Sparkles size={18}/></div>
                <button className="device-explore" onClick={onGuest}>Step inside your stay</button>
                <div className="device-home-indicator" aria-hidden="true"/>
              </div>
            </div>
            <div className="showcase-confirmation"><span className="showcase-check"><Check size={19}/></span><div><span>ONE LESS THING TO THINK ABOUT</span><strong>Your airport pickup is arranged.</strong><small>Confirmed by your Aster House host</small></div></div>
            <div className="showcase-footer"><WelcomeLoop/><span>One link.<br/><strong>A more thoughtful stay.</strong></span><span className="showcase-demo-label">INTERACTIVE<br/>DEMO</span></div>
          </div>
        </section>

        <section className="pitch-friction" id="business-case">
          <div className="pitch-section-intro light">
            <span className="pitch-kicker"><span />THE OPERATIONAL FRICTION</span>
            <h2>Your team answers the same questions. <em>Every stay.</em></h2>
          </div>
          <div className="pitch-friction-grid">
            <div className="pitch-chat-stack" aria-label="Examples of repeated guest messages">
              <span>“What’s the Wi-Fi password?”</span>
              <span>“How do I check in?”</span>
              <span>“Can I get a late checkout?”</span>
              <span>“Who do I contact about the AC?”</span>
            </div>
            <div className="pitch-friction-copy">
              <p>WhatsApp is excellent for conversation. It is less effective as a searchable guide, service catalogue and operating system for every stay.</p>
              <ul>
                <li><Clock3 />Routine questions interrupt the team</li>
                <li><MessageCircle />Important requests disappear inside chat threads</li>
                <li><CreditCard />Paid extras are easy for guests to miss</li>
                <li><Users />Service quality depends on who is on shift</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="pitch-flow" id="how-it-works">
          <div className="pitch-section-intro">
            <span className="pitch-kicker"><span />ONE LINK · THE WHOLE STAY</span>
            <h2>A better guest journey,<br /><em>without another app.</em></h2>
            <p>Send the concierge link with the booking confirmation or arrival message. The content changes with the guest, property and stage of the stay.</p>
          </div>
          <div className="pitch-journey">
            <article><span className="pitch-number">01</span><small>BEFORE ARRIVAL</small><h3>Prepare the guest</h3><p>Check-in instructions, directions, house details and optional airport pickup—available before the first “how do I…” message.</p><div><Check />Arrival guide</div><div><Check />Personal stay details</div></article>
            <article><span className="pitch-number">02</span><small>DURING THE STAY</small><h3>Make help effortless</h3><p>Wi-Fi, appliance guidance, local recommendations, housekeeping and issue reporting stay easy to find.</p><div><Check />Self-service answers</div><div><Check />Structured requests</div></article>
            <article><span className="pitch-number">03</span><small>AFTER CHECKOUT</small><h3>Close the loop</h3><p>Share checkout steps, capture private feedback and guide satisfied guests towards the right review channel.</p><div><Check />Checkout reminders</div><div><Check />Feedback journey</div></article>
          </div>
        </section>

        <section className="pitch-outcomes">
          <div className="pitch-section-intro split">
            <div><span className="pitch-kicker"><span />BUILT AROUND THE BUSINESS</span><h2>Hospitality that feels personal.<br /><em>Operations that feel lighter.</em></h2></div>
            <p>This is not a digital brochure. It gives guests a useful front door and gives the team one structured view of what needs attention.</p>
          </div>
          <div className="pitch-bento">
            <article className="pitch-bento-wide"><div><Clock3 /><span>TEAM EFFICIENCY</span></div><h3>Deflect the routine.<br />Focus on the exceptional.</h3><p>Put repeat answers where guests can find them instantly, while keeping your team available for situations that genuinely need a human.</p><div className="pitch-answers"><span>Wi-Fi details<CircleCheck /></span><span>Check-in time<CircleCheck /></span><span>House rules<CircleCheck /></span></div></article>
            <article className="pitch-bento-dark"><Sparkles /><span>REVENUE DISCOVERY</span><h3>Make useful extras visible.</h3><p>Airport pickup, groceries, cleaning and late checkout appear at the moment guests are most likely to need them.</p></article>
            <article><ShieldCheck /><span>CONSISTENCY</span><h3>One standard of care.</h3><p>Every guest sees the right information, regardless of property, shift or booking channel.</p></article>
            <article><LayoutDashboard /><span>ACCOUNTABILITY</span><h3>Know what needs attention.</h3><p>Requests carry a status, response and simple activity trail instead of vanishing inside a busy inbox.</p></article>
            <article className="pitch-bento-image"><img src="/images/living.webp" alt="Fictional premium short-let living room" /><div><Paintbrush /><span>YOUR BRAND</span><h3>Designed as an extension of the property.</h3></div></article>
          </div>
        </section>

        <section className="pitch-intelligence" id="analytics">
          <div className="pitch-intelligence-copy">
            <span className="pitch-kicker"><span />FROM GUEST ACTIVITY TO BETTER DECISIONS</span>
            <h2>The stay becomes<br /><em>measurable.</em></h2>
            <p>See what guests need, where your team slows down and which services create value—without losing the human feel of hospitality.</p>
            <div className="pitch-data-signals">
              <article className="pitch-data-signal"><strong>01</strong><div><h3>Know what guests use</h3><p>Measure concierge adoption, guide topics and the moments guests seek help.</p></div></article>
              <article className="pitch-data-signal"><strong>02</strong><div><h3>Improve team response</h3><p>Spot open requests, recurring issues and slower response patterns by property.</p></div></article>
              <article className="pitch-data-signal"><strong>03</strong><div><h3>Find useful revenue</h3><p>Understand which extras guests view, request and complete.</p></div></article>
            </div>
            <button className="pitch-button primary light" onClick={onAnalytics}>Explore sample analytics</button>
            <small className="pitch-data-disclaimer">Fictional reporting data · no visitor tracking in this demo</small>
          </div>

          <div className="pitch-data-stage" aria-label="Preview of the Salvete analytics dashboard">
            <div className="pitch-data-topbar"><span><ChartNoAxesCombined size={16} />Experience intelligence</span><small>LAST 30 DAYS</small></div>
            <div className="pitch-data-metrics">
              <div><span>Guest activation</span><strong>78%</strong><small>+9% vs prior period</small></div>
              <div><span>Service revenue</span><strong>₦420k</strong><small>Completed extras</small></div>
              <div><span>Median response</span><strong>11m</strong><small>2m faster</small></div>
            </div>
            <div className="pitch-data-chart">
              <div><span>Concierge activity</span><strong>+18%</strong></div>
              <svg viewBox="0 0 560 180" preserveAspectRatio="none" role="img" aria-label="Sample activity line trending upward">
                <defs><linearGradient id="pitch-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f16b3b" stopOpacity=".3"/><stop offset="1" stopColor="#f16b3b" stopOpacity="0"/></linearGradient></defs>
                <path className="pitch-chart-area" d="M0 158 C55 148 70 118 119 132 S198 87 247 104 S327 50 376 72 S464 26 560 18 L560 180 L0 180 Z" />
                <path className="pitch-chart-line" pathLength="1" d="M0 158 C55 148 70 118 119 132 S198 87 247 104 S327 50 376 72 S464 26 560 18" />
              </svg>
            </div>
            <div className="pitch-data-bottom">
              <div><Wifi size={17}/><span><strong>Top guide topic</strong><small>Wi-Fi & connection</small></span></div>
              <div><Sparkles size={17}/><span><strong>Top paid extra</strong><small>Airport pickup</small></span></div>
            </div>
          </div>
        </section>

        <section className="pitch-whatsapp">
          <div className="pitch-whatsapp-copy">
            <span className="pitch-kicker"><span />THE NATURAL OBJECTION</span>
            <h2>“Why not just use <em>WhatsApp?”</em></h2>
            <p>You should keep WhatsApp. The concierge gives it a better role.</p>
          </div>
          <div className="pitch-comparison">
            <article><MessageCircle /><span>WHATSAPP</span><h3>For conversation</h3><ul><li>Personal exceptions</li><li>Urgent help</li><li>Human reassurance</li><li>Live conversation</li></ul></article>
            <div className="pitch-plus">+</div>
            <article className="featured"><WelcomeLoop className="comparison-loop"/><span>SALVETE</span><h3>For everything repeatable</h3><ul><li>Stay information</li><li>Service discovery</li><li>Structured requests</li><li>Consistent answers</li></ul></article>
          </div>
          <p className="pitch-comparison-note">Together: fewer repetitive chats, better organised requests and a faster path to a human when it matters.</p>
        </section>

        <section className="pitch-tailored" id="tailored">
          <div className="pitch-section-intro">
            <span className="pitch-kicker"><span />NOT ONE-SIZE-FITS-ALL</span>
            <h2>Built around the way<br /><em>your business already works.</em></h2>
            <p>The Aster House experience is a sample. A live version is shaped around your properties, service standards, guest journey and tools.</p>
          </div>
          <div className="pitch-tailored-grid">
            <article><Building2 /><span>PROPERTIES</span><h3>Your portfolio</h3><p>One apartment or multiple locations, each with the right guide, contacts, policies and services.</p></article>
            <article><Paintbrush /><span>EXPERIENCE</span><h3>Your identity</h3><p>Brand, voice, imagery and interaction design made to feel native to your property.</p></article>
            <article><Wrench /><span>WORKFLOWS</span><h3>Your operations</h3><p>Custom request types, response stages, staff roles and escalation paths.</p></article>
            <article><CreditCard /><span>CONNECTIONS</span><h3>Your tools</h3><p>Where appropriate: booking or PMS data, Paystack payments, email and WhatsApp notifications.</p></article>
          </div>
          <p className="pitch-integration-note"><ShieldCheck size={17} />Connections are scoped for each implementation. This public demo does not access live bookings, messages or payments.</p>
        </section>

        <section className="pitch-demo-section">
          <div className="pitch-demo-image"><img src="/images/exterior.webp" alt="Exterior of the fictional Aster House property" /><span>FICTIONAL CONCEPT PROPERTY · LAGOS</span></div>
          <div className="pitch-demo-copy">
            <span className="pitch-kicker"><span />THE INTERACTIVE PROOF</span>
            <h2>Don’t just picture it.<br /><em>Try the stay.</em></h2>
            <p>Explore Aster House as a guest, submit a sample request, switch to the manager dashboard and respond. The complete loop takes about two minutes.</p>
            <button className="pitch-button primary light" onClick={onDemo}>Enter the Aster House demo</button>
            <div className="pitch-demo-shortcuts"><button onClick={onGuest}>Start as a guest</button><button onClick={onManager}>Open manager view</button></div>
            <small>No sign-up · Fictional data · No real booking or payment</small>
          </div>
        </section>

        <section className="pitch-faq">
          <div className="pitch-section-intro">
            <span className="pitch-kicker"><span />PRACTICAL QUESTIONS</span>
            <h2>What owners usually<br /><em>want to know.</em></h2>
          </div>
          <div className="pitch-faq-list">
            <details><summary>Will guests actually use it?<ChevronRight /></summary><p>There is nothing to install. Guests open a link from the message they already receive before arrival. Clear, useful information—and fast access to Wi-Fi, check-in and support—gives them a practical reason to return.</p></details>
            <details><summary>Does this replace WhatsApp?<ChevronRight /></summary><p>No. It handles repeatable information and structured requests, while WhatsApp remains available for urgent, personal or exceptional conversations.</p></details>
            <details><summary>Will it look like the Aster House demo?<ChevronRight /></summary><p>The interaction pattern can be similar, but the brand, content, properties, services and workflows are tailored to the operator. Aster House is a fictional demonstration, not a fixed template.</p></details>
            <details><summary>Can it connect to our existing tools?<ChevronRight /></summary><p>Potential connections include booking or property-management systems, Paystack, email and WhatsApp alerts. The exact scope depends on the tools you use and the access their APIs provide.</p></details>
            <details><summary>How is guest data handled?<ChevronRight /></summary><p>A production build would use authenticated manager access, time-limited guest access, appropriate privacy notices and only the data needed for the agreed workflow. The public demo itself uses fictional data stored only in the browser tab.</p></details>
          </div>
        </section>

        <section className="pitch-contact" id="contact">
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

          <form className="pitch-inquiry-form" onSubmit={submitInquiry}>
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
          </form>
        </section>

        <section className="pitch-final">
          <span className="pitch-kicker"><span />SEE THE IDEA IN MOTION</span>
          <h2>A more thoughtful stay.<br /><em>A more efficient operation.</em></h2>
          <p>Step into the fictional Aster House experience and see what a concierge built around your business could feel like.</p>
          <div className="pitch-final-actions"><button className="pitch-button primary light" onClick={onDemo}>Experience the live demo</button><button className="pitch-button quiet" onClick={() => scrollTo("contact")}>Discuss your property</button></div>
        </section>
      </main>

      <footer className="pitch-footer">
        <div className="pitch-footer-top">
          <div className="pitch-footer-brand">
            <div className="pitch-wordmark"><SalveteLockup /></div>
            <p>Hospitality technology for more thoughtful stays and better organised operations.</p>
          </div>
          <button className="pitch-footer-cta" onClick={() => scrollTo("contact")}>
            <span>PLANNING A BETTER GUEST JOURNEY?</span>
            <strong>Let&apos;s shape it together.</strong>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>

        <div className="pitch-footer-directory">
          <div className="pitch-footer-column">
            <span>EXPLORE</span>
            <button onClick={() => scrollTo("how-it-works")}>How it works</button>
            <button onClick={() => scrollTo("business-case")}>Business value</button>
            <button onClick={() => scrollTo("analytics")}>Analytics</button>
          </div>
          <div className="pitch-footer-column">
            <span>EXPERIENCE</span>
            <button onClick={onDemo}>Aster House demo</button>
            <button onClick={onGuest}>Guest concierge</button>
            <button onClick={onManager}>Manager view</button>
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
    </div>
  );
}
