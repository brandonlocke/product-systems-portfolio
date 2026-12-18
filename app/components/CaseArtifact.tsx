export default function CaseArtifact({ slug }: { slug: string }) {
  if (slug === "rewards") return (
    <figure className="case-artifact"><figcaption>Rewards · Observed activity in the first 12 weeks</figcaption><dl className="artifact-metrics"><div><dt>Customers supported</dt><dd>71,424</dd></div><div><dt>Ledger transactions</dt><dd>100,717</dd></div><div><dt>Value redeemed</dt><dd>$37,520</dd></div></dl><table className="artifact-table"><caption>Redemption by observed earning behavior</caption><thead><tr><th scope="col">Cohort</th><th scope="col">Redemption rate</th></tr></thead><tbody><tr><th scope="row">Earned beyond introductory grant</th><td className="mono">32.6%</td></tr><tr><th scope="row">Introductory grant only</th><td className="mono">0.35%</td></tr></tbody></table><p className="model-note">The cohorts differ in engagement. This comparison is an association and does not establish causal lift.</p></figure>
  );
  if (slug === "declined-services") return (
    <figure className="case-artifact"><figcaption>Recovery pilot · Decision and launch model</figcaption><ol className="model-steps"><li><b>Recognize the unresolved service.</b><span>Preserve the original recommendation and visit context.</span></li><li><b>Confirm there is a useful next action.</b><span>Check the service, audience, and availability of priced shop options.</span></li><li><b>Recheck eligibility before sending.</b><span>Remove customers whose current state no longer supports the message.</span></li><li><b>Send under manual control.</b><span>169 recipients processed after 11 queued sends were canceled.</span></li></ol><p className="model-note">Next measurement: original service → subsequent booking → paid order. That attribution is still to be validated.</p></figure>
  );
  if (slug === "booking-journey") return (
    <figure className="case-artifact">
      <figcaption>Recovery after payment setup</figcaption>
      <ol className="model-steps">
        <li><b>The time is gone.</b><span>Keep the car, service, shop and payment method. Ask for a new time and show the updated appointment before confirming.</span></li>
        <li><b>Confirmation failed for an unknown reason.</b><span>Keep all valid selections. Explain what failed and let the driver retry from review.</span></li>
        <li><b>The payment method needs attention.</b><span>Only ask for a payment change if the error points to the card itself. Preserve the other valid choices.</span></li>
      </ol>
    </figure>
  );
  if (slug === "membership") return (
    <figure className="case-artifact">
      <figcaption>Following the same buyers from sign-up through renewal</figcaption>
      <ol className="model-steps">
        <li><b>Identify the buyers.</b><span>Start with U.S. web customers who joined soon after seeing either prompt. Keep the two groups separate.</span></li>
        <li><b>Use the same people in both reports.</b><span>Match those buyers to their membership records and check paid status as of the same December date. Exclude unrelated sign-ups.</span></li>
        <li><b>Compare counts and shares.</b><span>The pop-up group still had slightly more paying members. The checkout group had a higher share still paying. Neither measure isolates the effect of placement.</span></li>
      </ol>
    </figure>
  );
  if (slug === "lifecycle-systems") return (
    <figure className="case-artifact"><figcaption>Lifecycle · Distinguishing signals from customer state</figcaption><table className="artifact-table"><caption>What an observed signal can establish</caption><thead><tr><th scope="col">Signal</th><th scope="col">Meaning</th><th scope="col">Decision</th></tr></thead><tbody><tr><th scope="row">Walk-in request</th><td>Intent to visit</td><td>Support the visit; verify completion separately.</td></tr><tr><th scope="row">Paid order</th><td>Payment recorded</td><td>Validate downstream fulfillment and attribution rules.</td></tr><tr><th scope="row">Declined service</th><td>Unresolved recommendation</td><td>Check current eligibility before recovery.</td></tr></tbody></table><p className="model-note">This model documents the distinctions journeys need. It does not imply every downstream integration is complete.</p></figure>
  );
  return (
    <figure className="case-artifact"><figcaption>Feedback · From service context to follow-up</figcaption><ol className="model-steps"><li><b>Qualify the service event.</b><span>Use the current timing anchor and carry customer and transaction context.</span></li><li><b>Deliver with suppression rules.</b><span>Keep survey frequency and eligibility explicit.</span></li><li><b>Classify and route the response.</b><span>Make ownership, team alerts, and CX follow-up visible.</span></li><li><b>Review system health.</b><span>Check completeness, routing, and suppression separately from executive reporting.</span></li></ol><p className="model-note">Target refinement: use true payment and completion timestamps as the timing source.</p></figure>
  );
}
