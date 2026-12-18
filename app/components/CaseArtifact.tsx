export default function CaseArtifact({ slug }: { slug: string }) {
  if (slug === "rewards") return (
    <figure className="case-artifact"><figcaption>Rewards · Observed activity in the first 12 weeks</figcaption><dl className="artifact-metrics"><div><dt>Customers supported</dt><dd>71,424</dd></div><div><dt>Ledger transactions</dt><dd>100,717</dd></div><div><dt>Value redeemed</dt><dd>$37,520</dd></div></dl><table className="artifact-table"><caption>Redemption by observed earning behavior</caption><thead><tr><th scope="col">Cohort</th><th scope="col">Redemption rate</th></tr></thead><tbody><tr><th scope="row">Earned beyond introductory grant</th><td className="mono">32.6%</td></tr><tr><th scope="row">Introductory grant only</th><td className="mono">0.35%</td></tr></tbody></table><p className="model-note">The cohorts differ in engagement. This comparison is an association and does not establish causal lift.</p></figure>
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
  const model = examples[slug];
  if (!model) return null;
  return (
    <figure className="case-artifact">
      <figcaption>{model.title}</figcaption>
      <ol className="model-steps">
        {model.rows.map(([name, detail]) => <li key={name}><b>{name}</b><span>{detail}</span></li>)}
      </ol>
    </figure>
  );
}

const examples: Record<string, { title: string; rows: [string, string][] }> = {
  "partner-referral": {
    title: "How I’d read the pilot",
    rows: [
      ["Few offer views lead to clicks.", "Test the wording or placement with the partner before changing registration."],
      ["Clicks outnumber arrivals.", "Check that the link works on the driver’s device and that we can recognize the visit."],
      ["New visitors leave at sign-up.", "Observe a few attempts and test comparing prices before registration if the form is the obstacle."],
      ["Drivers compare prices but rarely book.", "Check shop availability, estimate coverage and time slots before changing the offer."],
    ],
  },
  "declined-services": {
    title: "Example reminder for a cabin air filter",
    rows: [
      ["A paid oil change on the same car", "Exclude it. A return visit alone tells us nothing about the filter."],
      ["A filter replacement on another car", "Exclude it. The reminder concerned a different vehicle."],
      ["The same filter on the same car, paid after the email", "Count the first matching paid order in the review window. Compare rates with a group that received no message to estimate the effect of sending one."],
    ],
  },
  "feedback-system": {
    title: "A sample visit with three dates",
    rows: [
      ["Monday · Order created", "The driver picks a shop. A next-day survey would arrive before the visit."],
      ["Thursday · Work completed", "The shop finishes the repair. This is the date the support team needs when discussing the visit."],
      ["Friday · Order paid", "Start the survey delay here. A later note on a support ticket shouldn’t restart the clock."],
    ],
  },
  "lifecycle-systems": {
    title: "My checklist for a walk-in visit",
    rows: [
      ["Directions", "Confirm that the driver requested this shop and the visit is still open."],
      ["Receipt", "Check the payment record and the amounts applied to this order."],
      ["Service history", "Confirm which work the shop completed on this vehicle. Leave unperformed recommendations out."],
    ],
  },
};
