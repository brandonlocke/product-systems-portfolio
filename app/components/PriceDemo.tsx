"use client";

import { useId, useState } from "react";

export default function PriceDemo({ compact }: { compact: boolean }) {
  const [discount, setDiscount] = useState(20);
  const id = useId();
  // The baseline is 100 paid memberships over one fixed billing period.
  // Ceiling keeps the result at or above baseline for whole members.
  const count = Math.ceil(10000 / (100 - discount));
  const maxMembers = Math.ceil(10000 / (100 - 40));
  return (
    <figure className={`product-demo demo-membership${compact ? " demo-compact" : ""}`}
      aria-label="Membership pricing. Interactive product demonstration."
      onFocusCapture={() => window.dispatchEvent(new CustomEvent("portfolio-demo-active", {detail:id}))}>
      <figcaption><span>ILLUSTRATIVE CALCULATOR</span><strong>Membership</strong></figcaption>
      <div className="demo-window price-model">
        <span className="demo-small-label">Compare equal billing periods</span>
        <h4>How many members would match the dues from 100 at full price?</h4>
        <label htmlFor={id}>Introductory discount <b className="mono">{discount}%</b></label>
        <input id={id} type="range" min="0" max="40" step="5" value={discount}
          aria-valuetext={`${discount} percent off`}
          onChange={event => setDiscount(Number(event.target.value))} />
        <div className="price-scale" aria-hidden="true"><span>0%</span><span>40%</span></div>
        <div className="dues-chart" aria-live="polite" aria-atomic="true">
          <div className="dues-line">Full price <strong className="mono">100</strong></div>
          <div className="dues-bar" aria-hidden="true"><i style={{width: `${10000 / maxMembers}%`}} /></div>
          <div className="dues-line">At {discount}% off <strong className="mono">{count}</strong></div>
          <div className="dues-bar" aria-hidden="true"><i style={{width: `${count * 100 / maxMembers}%`}} /></div>
          <p><strong>{count - 100} more paying members</strong> to match or exceed full-price dues.</p>
        </div>
        <button type="button" className="demo-reset" disabled={discount === 20} onClick={() => setDiscount(20)}>Reset to 20%</button>
      </div>
      <p className="demo-step-caption">Sample numbers only. Assumes equal time paying and rounds up to whole members. Compares gross dues before costs.</p>
    </figure>
  );
}
