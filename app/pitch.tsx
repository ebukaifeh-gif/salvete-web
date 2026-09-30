"use client";

import { BookOpen, ChartNoAxesCombined, Check, LayoutDashboard, MessageCircle, Sparkles, Wifi } from "lucide-react";
import Link from "next/link";
import { WelcomeLoop } from "./brand";
import { MarketingClose, MarketingShell } from "./marketing-shell";

type PitchPageProps = {
  onDemo: () => void;
  onGuest: () => void;
  onManager: () => void;
  onAnalytics: () => void;
};

export default function PitchPage({ onDemo, onGuest, onManager, onAnalytics }: PitchPageProps) {
  return (
    <MarketingShell active="home" onDemo={onDemo}>
      <section className="pitch-hero home-hero">
        <div className="pitch-hero-copy">
          <span className="pitch-kicker"><span />FOR SHORT-LETS · SERVICED APARTMENTS · BOUTIQUE STAYS</span>
          <h1>A better stay starts <em>before</em> the door opens.</h1>
          <p className="pitch-lede">Give every guest one beautifully branded place for arrival details, stay information, useful extras and support—while your team spends less time repeating the same answers.</p>
          <div className="pitch-actions">
            <button className="pitch-button primary" onClick={onDemo}>Try the live demo</button>
            <Link className="pitch-button quiet" href="/product" prefetch>See how it works</Link>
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

      <section className="pitch-value-case home-value-case">
        <div className="pitch-value-heading">
          <span className="pitch-kicker"><span />WHY OWNERS USE SALVETE</span>
          <h2>One guest link.<br /><em>Four business outcomes.</em></h2>
          <p>WhatsApp remains available for human conversation. Salvete gives every repeatable part of the stay a clearer, more useful home.</p>
        </div>
        <div className="pitch-value-grid">
          <article className="marketing-reveal"><MessageCircle /><span>01</span><h3>Fewer repeat messages</h3><p>Guests find check-in, Wi-Fi and common answers without waiting for a reply.</p></article>
          <article className="marketing-reveal"><Sparkles /><span>02</span><h3>More visible services</h3><p>Useful extras appear when guests are most likely to need them.</p></article>
          <article className="marketing-reveal"><LayoutDashboard /><span>03</span><h3>Organised requests</h3><p>Guest needs arrive with a clear status instead of disappearing inside chat threads.</p></article>
          <article className="marketing-reveal"><ChartNoAxesCombined /><span>04</span><h3>Useful guest insight</h3><p>See what guests use, request and where the experience can improve.</p></article>
        </div>
      </section>

      <section className="pitch-demo-section pitch-demo-early home-demo">
        <div className="pitch-demo-image"><img src="/images/exterior.webp" alt="Exterior of the fictional Aster House property" /><span>FICTIONAL CONCEPT PROPERTY · LAGOS</span></div>
        <div className="pitch-demo-copy">
          <span className="pitch-kicker"><span />THE INTERACTIVE PROOF</span>
          <h2>Don’t just picture it.<br /><em>Try the stay.</em></h2>
          <p>Explore Aster House as a guest, submit a sample request, then switch to the manager dashboard and respond. The complete loop takes about two minutes.</p>
          <button className="pitch-button primary light" onClick={onDemo}>Try the live demo</button>
          <div className="pitch-demo-shortcuts"><button onClick={onGuest}>Explore as a guest</button><button onClick={onManager}>View as a manager</button></div>
          <small>No sign-up · Fictional data · No real booking or payment</small>
        </div>
      </section>

      <section className="home-how">
        <div className="pitch-section-intro">
          <span className="pitch-kicker"><span />ONE LINK · THE WHOLE STAY</span>
          <h2>Useful before arrival.<br /><em>Effortless throughout.</em></h2>
          <p>Send the concierge with the booking confirmation or arrival message. It changes with the guest, property and stage of the stay.</p>
        </div>
        <div className="home-how-grid">
          <article className="marketing-reveal"><span>01</span><small>BEFORE ARRIVAL</small><h3>Prepare the guest</h3><p>Arrival details, directions and optional services are ready before the first question.</p></article>
          <article className="marketing-reveal"><span>02</span><small>DURING THE STAY</small><h3>Make help effortless</h3><p>Guides, recommendations, requests and support remain easy to find.</p></article>
          <article className="marketing-reveal"><span>03</span><small>AFTER CHECKOUT</small><h3>Close the loop</h3><p>Share checkout steps, capture feedback and learn from the stay.</p></article>
        </div>
        <Link className="marketing-text-link" href="/product" prefetch>Explore the complete product <span aria-hidden="true">→</span></Link>
      </section>

      <section className="home-intelligence">
        <div className="home-intelligence-copy">
          <span className="pitch-kicker"><span />FROM GUEST ACTIVITY TO BETTER DECISIONS</span>
          <h2>The stay becomes <em>measurable.</em></h2>
          <p>Understand guest adoption, service demand, request patterns and team response without making hospitality feel impersonal.</p>
          <div className="home-intelligence-actions"><button className="pitch-button primary light" onClick={onAnalytics}>Explore sample analytics</button><Link href="/for-operators" prefetch>See the operator experience</Link></div>
        </div>
        <div className="home-metric-stage marketing-reveal" aria-label="Illustrative analytics summary">
          <div><span>Guest activation</span><strong>78%</strong><small>Illustrative sample</small></div>
          <div><span>Median response</span><strong>11m</strong><small>2m faster</small></div>
          <div><span>Service revenue</span><strong>₦420k</strong><small>Completed extras</small></div>
        </div>
      </section>

      <MarketingClose onDemo={onDemo} title={<>See what a more thoughtful stay could look like for <em>your property.</em></>} text="Explore the working Aster House demo, then let’s shape the right guest journey, services and workflows for your business." />
    </MarketingShell>
  );
}
