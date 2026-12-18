"use client";

import { useId, useState } from "react";
import { ShopArt } from "./DemoArt";

export default function EstimateDemo({ full = false }: { full?: boolean }) {
  const [brakes, setBrakes] = useState(false);
  const [shared, setShared] = useState(false);
  const [searched, setSearched] = useState(false);
  const needsSearch = full && shared && !searched;
  const id = useId();
  const shops = [
    {name: "Oak Street Auto", variant: 0, oil: 65, brake: null},
    {name: "City Auto Care", variant: 1, oil: 72, brake: 20},
  ].map(shop => ({
    ...shop,
    total: shop.oil + (brakes ? shop.brake ?? 0 : 0),
    partial: brakes && shop.brake === null,
  })).sort((a,b) => Number(a.partial) - Number(b.partial) || a.total - b.total);

  return (
    <figure className="estimate-demo product-demo" aria-label="Partner referral. Interactive product demonstration."
      onFocusCapture={() => window.dispatchEvent(new CustomEvent("portfolio-demo-active", { detail:id }))}>
      <figcaption><span>INTERACTIVE RECONSTRUCTION</span><strong>Price comparison</strong></figcaption>
      <div className="demo-window estimate-model">
        <div className="demo-small-label">You chose Oak Street Auto on a partner map</div>
        <div className="demo-options" role="group" aria-label="Partner link type">
          <button type="button" aria-pressed={!shared} onClick={() => { setShared(false); setSearched(false); }}>Shop link</button>
          <button type="button" aria-pressed={shared} onClick={() => { if (!shared) setSearched(false); setShared(true); }}>Shared link</button>
        </div>
        <p className="referral-note" role="status">{needsSearch
          ? "The shared link left your shop behind. Start a new search to find it again."
          : shared ? "These are sample results after searching by ZIP code. No shop is preselected."
          : "Oak Street Auto carries over. You can compare it with nearby shops right away."}</p>
        {needsSearch ? (
          <div className="shop-search">
            <ShopArt />
            <h4>Find your shop again</h4>
            <p>Your service selection will stay the same.</p>
            <button className="demo-product-button" type="button" onClick={() => setSearched(true)}>Search a sample ZIP code <span aria-hidden="true">→</span></button>
          </div>
        ) : <>
        <div className="estimate-heading"><b>Oil change</b><label><input type="checkbox" checked={brakes} onChange={event => setBrakes(event.target.checked)}/> Add a brake check</label></div>
        <div aria-live="polite" aria-atomic="true">
          {shops.map(shop => (
            <div className="estimate-row" key={shop.name}>
              <ShopArt variant={shop.variant} />
              <div><b>{shop.name}</b>{!shared && shop.variant === 0 && <span className="chosen-shop">Your selection</span>}
                <span className={shop.partial ? "incomplete" : ""}>{shop.partial ? "Partial estimate. Brake check priced at the shop." : brakes ? "Oil change and brake check" : "Oil change"}</span>
              </div>
              <b className="mono">${shop.total}</b>
            </div>
          ))}
          <p className="estimate-rule">{brakes ? "City Auto Care comes first because it priced both services. We can’t tell which shop is cheaper yet." : "Both shops priced the same work. The lower estimate comes first."}</p>
        </div>
        </>}
        {full && (brakes || shared) && <button type="button" className="demo-reset" onClick={() => {setBrakes(false);setSearched(false);setShared(false);}}>Reset comparison</button>}
      </div>
      <p className="demo-step-caption">Sample shops and prices. Change the link or add a service to see how the comparison changes.</p>
    </figure>
  );
}
