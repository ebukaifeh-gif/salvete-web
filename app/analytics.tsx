"use client";

import { useEffect, useMemo, useState } from "react";
import { Banknote, ChartNoAxesCombined, CircleCheck, Clock3, Plane, Star, UserRoundCheck, Wifi, Wrench } from "lucide-react";
import { analyticsSnapshots, buildTrendPath, getConversion, type AnalyticsRange } from "./analytics-data";

const ranges: { id: AnalyticsRange; label: string }[] = [
  { id: "7d", label: "7 days" },
  { id: "30d", label: "30 days" },
  { id: "90d", label: "90 days" },
];

function useAnimatedNumber(value: number, duration = 650) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    const start = performance.now();
    const from = shown;
    let frame = 0;
    const update = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setShown(from + (value - from) * eased);
      if (progress < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
    // `shown` is intentionally captured at the beginning of each range change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);
  return shown;
}

function AnalyticsMetric({ icon: Icon, label, value, format, note }: { icon: typeof Banknote; label: string; value: number; format: (value: number) => string; note: string }) {
  const animated = useAnimatedNumber(value);
  return <article className="analytics-metric">
    <span className="analytics-metric-icon"><Icon size={19} strokeWidth={1.7} /></span>
    <span>{label}</span>
    <strong>{format(animated)}</strong>
    <small>{note}</small>
  </article>;
}

export default function AnalyticsDashboard() {
  const [range, setRange] = useState<AnalyticsRange>("30d");
  const snapshot = analyticsSnapshots[range];
  const path = useMemo(() => buildTrendPath(snapshot.trend), [snapshot.trend]);
  const conversion = getConversion(snapshot);

  return <div className="analytics-dashboard">
    <header className="analytics-heading">
      <div>
        <span className="eyebrow accent">GUEST EXPERIENCE INTELLIGENCE</span>
        <h1>See what makes<br /><em>a better stay.</em></h1>
        <p>Understand guest adoption, service demand and team responsiveness without turning hospitality into a spreadsheet exercise.</p>
      </div>
      <div className="analytics-heading-tools">
        <span className="analytics-sample"><span />Fictional sample data</span>
        <div className="analytics-range" aria-label="Analytics date range">
          {ranges.map(item => <button key={item.id} aria-pressed={range === item.id} onClick={() => setRange(item.id)}>{item.label}</button>)}
        </div>
      </div>
    </header>

    <section className="analytics-metrics" aria-label="Key performance indicators">
      <AnalyticsMetric icon={UserRoundCheck} label="Guest activation" value={snapshot.activation} format={value => `${Math.round(value)}%`} note={`${snapshot.activeGuests} guests opened the concierge`} />
      <AnalyticsMetric icon={Banknote} label="Service revenue" value={snapshot.revenue} format={value => `₦${Math.round(value / 1000).toLocaleString("en-NG")}k`} note="Completed sample services" />
      <AnalyticsMetric icon={Clock3} label="Median response" value={snapshot.responseMinutes} format={value => `${Math.round(value)}m`} note="From request to first update" />
      <AnalyticsMetric icon={Star} label="Guest satisfaction" value={snapshot.satisfaction} format={value => value.toFixed(1)} note="Private post-stay feedback" />
    </section>

    <div className="analytics-primary-grid">
      <section className="analytics-card analytics-trend-card">
        <div className="analytics-card-heading">
          <div><span className="eyebrow">CONCIERGE ACTIVITY</span><h2>Guests are finding answers.</h2></div>
          <span className="analytics-change">+18% <small>vs prior period</small></span>
        </div>
        <div className="analytics-chart-wrap" role="img" aria-label={`Concierge activity trend for the last ${range === "7d" ? "7" : range === "30d" ? "30" : "90"} days, generally increasing`}>
          <svg className="analytics-chart" viewBox="0 0 620 220" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="activity-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f16b3b" stopOpacity=".24"/><stop offset="1" stopColor="#f16b3b" stopOpacity="0"/></linearGradient></defs>
            <path className="analytics-area" d={`${path} L620,220 L0,220 Z`} />
            <path className="analytics-line" d={path} pathLength="1" />
          </svg>
          <div className="analytics-axis"><span>Start</span><span>Today</span></div>
        </div>
      </section>

      <section className="analytics-card analytics-funnel-card">
        <div className="analytics-card-heading"><div><span className="eyebrow">SERVICE JOURNEY</span><h2>From interest to income.</h2></div><strong>{conversion}%</strong></div>
        <div className="analytics-funnel">
          {snapshot.funnel.map((item, index) => <div key={item.label}>
            <span>{item.label}</span><strong>{item.value.toLocaleString("en-NG")}</strong>
            <i style={{ width: `${Math.max(18, (item.value / snapshot.funnel[0].value) * 100)}%`, animationDelay: `${index * 80}ms` }} />
          </div>)}
        </div>
        <p><CircleCheck size={16} />{conversion}% of service views reached completion in this sample.</p>
      </section>
    </div>

    <div className="analytics-secondary-grid">
      <section className="analytics-card analytics-services-card">
        <div className="analytics-card-heading"><div><span className="eyebrow">TOP SERVICES</span><h2>What guests choose.</h2></div><Banknote size={22} /></div>
        <div className="analytics-services">
          {snapshot.services.map(item => <div key={item.label}><div><span>{item.label}</span><strong>₦{item.value.toLocaleString("en-NG")}</strong></div><span className="analytics-service-track"><i style={{ width: `${item.share}%` }} /></span><small>{item.share}% of service revenue</small></div>)}
        </div>
      </section>

      <section className="analytics-card analytics-insights-card">
        <div className="analytics-card-heading"><div><span className="eyebrow">ACTIONABLE SIGNALS</span><h2>Three things to act on.</h2></div><ChartNoAxesCombined size={22} /></div>
        <div className="analytics-insights">
          <article><Wifi /><div><strong>Wi-Fi is the top guide topic</strong><p>Pin connection details to the guest home screen before check-in.</p></div></article>
          <article><Plane /><div><strong>Airport pickup leads revenue</strong><p>Promote it 48 hours before arrival, when intent is strongest.</p></div></article>
          <article><Wrench /><div><strong>AC questions are repeating</strong><p>Add a visual thermostat guide and flag recurring property issues.</p></div></article>
        </div>
      </section>

      <section className="analytics-card analytics-properties-card">
        <div className="analytics-card-heading"><div><span className="eyebrow">PROPERTY COMPARISON</span><h2>Where attention is needed.</h2></div></div>
        <div className="analytics-property-table" role="table" aria-label="Sample property performance comparison">
          <div role="row" className="analytics-property-head"><span role="columnheader">Property</span><span role="columnheader">Activation</span><span role="columnheader">Response</span><span role="columnheader">Rating</span></div>
          <div role="row"><strong role="cell">Amber Suite</strong><span role="cell">82%</span><span role="cell">9m</span><span role="cell">4.8</span></div>
          <div role="row"><strong role="cell">Palm Suite</strong><span role="cell">73%</span><span role="cell">14m</span><span role="cell">4.6</span></div>
        </div>
      </section>
    </div>

    <div className="analytics-disclosure"><CircleCheck size={17} /><p>This dashboard uses fictional data to demonstrate the reporting experience. A production version would collect only agreed operational events, use role-based access and support retention and consent controls.</p></div>
  </div>;
}
