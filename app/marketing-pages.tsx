"use client";

import {
  BookOpen,
  Building2,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  CircleCheck,
  Clock3,
  CreditCard,
  LayoutDashboard,
  MessageCircle,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  Wifi,
  Wrench,
} from "lucide-react";
import PilotOffer from "./pilot-offer";
import {analyticsSnapshots} from "./analytics-data";
import { ContactPanel, MarketingClose, MarketingShell } from "./marketing-shell";

export function ProductMarketingPage() {
  return (
    <MarketingShell active="product">
      <section className="marketing-page-hero product-page-hero">
        <div>
          <span className="pitch-kicker"><span />THE GUEST EXPERIENCE</span>
          <h1>One thoughtful place for the <em>whole stay.</em></h1>
          <p>Salvete turns arrival information, property guidance, useful extras and support into a personal digital concierge guests can open from any browser.</p>
          <div className="pitch-actions"><a className="pitch-button primary" href="/#demo">Try the live demo</a><a className="pitch-button quiet" href="/contact">Discuss your property</a></div>
        </div>
        <div className="product-hero-card marketing-reveal">
          <span>ASTER HOUSE · GUEST VIEW</span>
          <img src="/images/bedroom.webp" alt="Sunlit bedroom in the fictional Amber Suite" />
          <div><small>MAKE YOURSELF AT HOME</small><h2>Hello, Ada.</h2><p>Your arrival, stay details and requests—beautifully organised.</p></div>
          <div className="product-hero-shortcuts"><span><Wifi />Connect</span><span><BookOpen />Stay guide</span><span><MessageCircle />Your host</span></div>
        </div>
      </section>

      <section className="pitch-flow product-journey">
        <div className="pitch-section-intro">
          <span className="pitch-kicker"><span />BEFORE · DURING · AFTER</span>
          <h2>A continuous guest journey,<br /><em>not another app.</em></h2>
          <p>Share one link with the booking confirmation or arrival message. Property guides are configurable. Try the stay-stage preview in the demo; automated guest delivery is scoped separately.</p>
        </div>
        <div className="pitch-journey">
          <article className="marketing-reveal"><span className="pitch-number">01</span><small>BEFORE ARRIVAL</small><h3>Prepare the guest</h3><p>Check-in instructions, directions, house details and optional airport pickup—available before the first “how do I…” message.</p><div><Check />Arrival guide</div><div><Check />Personal stay details</div></article>
          <article className="marketing-reveal"><span className="pitch-number">02</span><small>DURING THE STAY</small><h3>Make help effortless</h3><p>Wi-Fi, appliance guidance, local recommendations, housekeeping and issue reporting stay easy to find.</p><div><Check />Self-service answers</div><div><Check />Structured requests</div></article>
          <article className="marketing-reveal"><span className="pitch-number">03</span><small>AFTER CHECKOUT</small><h3>Close the loop</h3><p>Share checkout steps, capture private feedback and offer every guest the same opportunity to leave an honest review, regardless of rating.</p><div><Check />Checkout reminders</div><div><Check />Feedback journey</div></article>
        </div>
      </section>

      <section className="product-moments">
        <div className="pitch-section-intro split">
          <div><span className="pitch-kicker"><span />DESIGNED AROUND REAL MOMENTS</span><h2>Useful when the guest<br /><em>actually needs it.</em></h2></div>
          <p>The concierge is not a digital brochure. It helps guests complete the next useful action without searching through old messages or waiting for a reply.</p>
        </div>
        <div className="product-moment-grid">
          <article className="marketing-reveal"><img src="/images/exterior.webp" alt="Exterior of the fictional Aster House property" /><div><span>ARRIVAL</span><h3>Know exactly where to go.</h3><p>Directions, access instructions, check-in times and host contact details remain together.</p></div></article>
          <article className="marketing-reveal"><img src="/images/kitchen.webp" alt="Kitchen prepared for a guest arrival" /><div><span>SERVICES</span><h3>Make the useful extras visible.</h3><p>Airport pickup, fridge stocking, cleaning and late checkout appear at the right moment.</p></div></article>
          <article className="marketing-reveal"><img src="/images/living.webp" alt="Fictional premium short-let living room" /><div><span>SUPPORT</span><h3>Ask for help without starting over.</h3><p>Structured requests give the guest clarity and give the property team the details needed to respond.</p></div></article>
        </div>
      </section>

      <section className="product-two-sides">
        <div className="product-side guest-side marketing-reveal"><span>FOR THE GUEST</span><h2>Everything feels considered.</h2><ul><li><CircleCheck />A personal welcome and stay details</li><li><CircleCheck />Instant access to property information</li><li><CircleCheck />Simple service and support requests</li><li><CircleCheck />Clear updates from the property team</li></ul><a href="/#try">Explore as a guest <span aria-hidden="true">→</span></a></div>
        <div className="product-side manager-side marketing-reveal"><span>FOR THE TEAM</span><h2>Everything stays organised.</h2><ul><li><CircleCheck />One view of guest requests</li><li><CircleCheck />Statuses, responses and activity history</li><li><CircleCheck />Editable services and property information</li><li><CircleCheck />Insight into recurring guest needs</li></ul><a href="/#manager">View as a manager <span aria-hidden="true">→</span></a></div>
      </section>

      <section className="whatsapp-band marketing-reveal">
        <MessageCircle />
        <div><span>WHATSAPP STILL HAS A PLACE</span><h2>Keep the conversation. Remove the repetition.</h2><p>Salvete handles the information and structured actions guests should be able to access instantly. WhatsApp remains available for personal, urgent or exceptional conversations.</p></div>
      </section>

      <MarketingClose title={<>Experience the journey from both <em>sides of the stay.</em></>} text="Open the live concierge as a guest, submit a request and switch to the manager dashboard to respond." />
    </MarketingShell>
  );
}

export function OperatorsMarketingPage() {
  return (
    <MarketingShell active="operators">
      <section className="marketing-page-hero operator-page-hero">
        <div>
          <span className="pitch-kicker"><span />FOR PROPERTY OWNERS & OPERATORS</span>
          <h1>Hospitality that feels personal. <em>Operations that feel lighter.</em></h1>
          <p>Give guests a useful front door while your team gains one structured view of services, requests and the moments that need attention.</p>
          <div className="pitch-actions"><a className="pitch-button primary" href="/#manager">View the manager experience</a><a className="pitch-button quiet" href="/contact">Discuss your operation</a></div>
        </div>
        <div className="operator-hero-visual marketing-reveal">
          <div className="operator-mini-head"><span><LayoutDashboard />Today at Aster House</span><small>ILLUSTRATIVE DEMO</small></div>
          <div className="operator-mini-metrics"><span><small>Open requests</small><strong>2</strong></span><span><small>Upcoming stays</small><strong>2</strong></span><span><small>Departure today</small><strong>1</strong></span></div>
          <div className="operator-mini-request"><i>TW</i><span><strong>Late checkout</strong><small>Tomi Williams · Onyx Suite</small></span><b>AWAITING REVIEW</b></div>
          <div className="operator-mini-request"><i>DM</i><span><strong>Airport pickup</strong><small>Daniel Mensah · Onyx Suite</small></span><b className="scheduled">SCHEDULED</b></div>
        </div>
      </section>

      <section className="pitch-outcomes operator-outcomes">
        <div className="pitch-section-intro split">
          <div><span className="pitch-kicker"><span />BUILT AROUND THE BUSINESS</span><h2>A better experience should create<br /><em>a better operation.</em></h2></div>
          <p>Salvete helps remove repetitive work, make useful services easier to discover and create a clearer record of what guests need.</p>
        </div>
        <div className="pitch-bento">
          <article className="pitch-bento-wide marketing-reveal"><div><Clock3 /><span>TEAM EFFICIENCY</span></div><h3>Deflect the routine.<br />Focus on the exceptional.</h3><p>Put repeat answers where guests can find them instantly, while keeping your team available for situations that genuinely need a human.</p><div className="pitch-answers"><span>Wi-Fi details<CircleCheck /></span><span>Check-in time<CircleCheck /></span><span>House rules<CircleCheck /></span></div></article>
          <article className="pitch-bento-dark marketing-reveal"><Sparkles /><span>REVENUE DISCOVERY</span><h3>Make useful extras visible.</h3><p>Airport pickup, groceries, cleaning and late checkout appear when guests are most likely to need them.</p></article>
          <article className="marketing-reveal"><LayoutDashboard /><span>ACCOUNTABILITY</span><h3>Know what needs attention.</h3><p>Requests carry a status, response and activity trail instead of vanishing inside a busy inbox.</p></article>
          <article className="pitch-bento-image marketing-reveal"><img src="/images/living.webp" alt="Fictional premium short-let living room" /><div><Paintbrush /><span>YOUR BRAND · ONE STANDARD</span><h3>Designed as an extension of the property.</h3></div></article>
        </div>
      </section>

      <section className="pitch-intelligence operator-intelligence">
        <div className="pitch-intelligence-copy">
          <span className="pitch-kicker"><span />FROM GUEST ACTIVITY TO BETTER DECISIONS</span>
          <h2>The stay becomes<br /><em>measurable.</em></h2>
          <p>See what guests need, where your team slows down and which services create value—without losing the human feel of hospitality.</p>
          <div className="pitch-data-signals">
            <article className="pitch-data-signal marketing-reveal"><strong>01</strong><div><h3>Know what guests use</h3><p>Measure concierge adoption, guide topics and the moments guests seek help.</p></div></article>
            <article className="pitch-data-signal marketing-reveal"><strong>02</strong><div><h3>Improve team response</h3><p>Spot open requests, recurring issues and slower response patterns by property.</p></div></article>
            <article className="pitch-data-signal marketing-reveal"><strong>03</strong><div><h3>Find useful revenue</h3><p>Understand which extras guests view, request and complete.</p></div></article>
          </div>
          <a className="pitch-button primary light" href="/#manager/analytics">Explore sample analytics</a>
          <small className="pitch-data-disclaimer">Fictional reporting data · no visitor tracking in this demo</small>
        </div>
        <div className="pitch-data-stage marketing-reveal" aria-label="Preview of the Salvete analytics dashboard">
          <div className="pitch-data-topbar"><span><ChartNoAxesCombined size={16} />Experience intelligence</span><small>SAMPLE · 16 SEP–15 OCT 2026</small></div>
          <div className="pitch-data-metrics"><div><span>Stay-link activation</span><strong>{analyticsSnapshots["30d"].activation}%</strong><small>14 opened / 18 delivered</small></div><div><span>Sample gross collected</span><strong>₦{analyticsSnapshots["30d"].revenue/1000}k</strong><small>6 paid and fulfilled extras</small></div><div><span>Contribution</span><strong>₦{(analyticsSnapshots["30d"].contribution/1000).toFixed(1)}k</strong><small>After delivery costs and fees</small></div></div>
          <div className="pitch-data-bottom"><div><Sparkles size={17}/><span><strong>Reconcile the numbers</strong><small>Open analytics to inspect every sample transaction.</small></span></div></div>
        </div>
      </section>

      <section className="pitch-tailored operator-tailored">
        <div className="pitch-section-intro">
          <span className="pitch-kicker"><span />CONFIGURABLE, REPEATABLE SETUP</span>
          <h2>Your brand.<br /><em>A consistent operating standard.</em></h2>
          <p>We map your guest journey, property information and service workflows first. Then we configure a standard experience for your brand and team. Integrations follow only when the core workflow is working.</p>
        </div>
        <div className="pitch-tailored-grid">
          <article className="marketing-reveal"><Building2 /><span>PROPERTIES</span><h3>Your portfolio</h3><p>Start with up to three units; apply the same verified content and service standards as the portfolio grows.</p></article>
          <article className="marketing-reveal"><Paintbrush /><span>EXPERIENCE</span><h3>Your identity</h3><p>Configure your brand, voice, imagery and guides within a consistent, tested experience.</p></article>
          <article className="marketing-reveal"><Wrench /><span>WORKFLOWS</span><h3>Your operations</h3><p>Structured requests, team assignment, priorities, due times and internal handover notes.</p></article>
          <article className="marketing-reveal"><CreditCard /><span>CONNECTIONS</span><h3>Your tools</h3><p>Where appropriate: booking or PMS data, Paystack payments, email and WhatsApp notifications.</p></article>
        </div>
        <p className="pitch-integration-note"><ShieldCheck size={17} />Connections are scoped for each implementation. This public demo does not access live bookings, messages or payments.</p>
      </section>

      <PilotOffer/>
      <section className="pitch-faq operator-faq">
        <div className="pitch-section-intro"><span className="pitch-kicker"><span />PRACTICAL QUESTIONS</span><h2>What owners usually<br /><em>want to know.</em></h2></div>
        <div className="pitch-faq-list">
          <details><summary>Will guests actually use it?<ChevronRight /></summary><p>No installation is required, but adoption is not guaranteed. The pilot measures delivered links, first opens and repeat contacts per occupied reservation, and tests when your team shares the link.</p></details>
          <details><summary>Does this replace WhatsApp?<ChevronRight /></summary><p>No. Salvete handles repeatable information and structured requests. WhatsApp remains available for urgent, personal or exceptional conversations.</p></details>
          <details><summary>Will it look like the Aster House demo?<ChevronRight /></summary><p>The interaction pattern can be similar, but the brand, guides and services are configured for the operator within the same tested workflow.</p></details>
          <details><summary>Can it connect to our existing tools?<ChevronRight /></summary><p>Potential connections include booking or property-management systems, Paystack, email and WhatsApp alerts. Exact scope depends on the tools and available access.</p></details>
          <details><summary>What does setup involve?<ChevronRight /></summary><p>We begin with your properties, guest journey, recurring questions, services and staff workflow. The concierge is then structured, branded and tested around the experience you want to deliver.</p></details>
          <details><summary>How is pricing worked out?<ChevronRight /></summary><p>The written proposal separates setup, recurring subscription, active-unit count and support coverage. Any integrations or third-party charges are listed separately. Agree the pilot price and continuation terms before launch; there are no payment commitments through this website.</p></details>
          <details><summary>How is guest data handled?<ChevronRight /></summary><p>A production build would use authenticated manager access, time-limited guest access, appropriate privacy notices and only the data needed for the agreed workflow.</p></details>
        </div>
      </section>

      <MarketingClose title={<>Shape the guest experience around <em>your operation.</em></>} text="Tell us where guests need more clarity, where your team loses time and which services deserve greater visibility." />
    </MarketingShell>
  );
}

export function ContactMarketingPage() {
  return (
    <MarketingShell active="contact">
      <section className="contact-page-intro">
        <span className="pitch-kicker"><span />START A CONVERSATION</span>
        <h1>Let&apos;s make the stay feel <em>better organised.</em></h1>
        <p>Tell us about your properties, your current guest journey and the parts of the operation you would most like to improve.</p>
      </section>
      <ContactPanel />
    </MarketingShell>
  );
}
