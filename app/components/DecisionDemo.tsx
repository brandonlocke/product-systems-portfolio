"use client";

import { useState } from "react";
import { FilterArt, VehicleArt } from "./DemoArt";

type Example = {
  heading: string;
  scenario: string;
  prompt: string;
  options: {label: string; title: string; detail: string}[];
};

export const decisions: Record<string, Example> = {
  "declined-services": {
    heading: "Should this reminder go out?",
    scenario: "On Monday a driver passed on a cabin air filter. The reminder is still in the queue.",
    prompt: "What changed by Friday?",
    options: [
      {label: "Filter booked", title: "Hold the reminder.", detail: "The driver has already booked the same work on this car. A discount now would ask them to repeat a decision they’ve made."},
      {label: "Oil change booked", title: "Check the service.", detail: "A different booking doesn’t resolve the filter recommendation. Check the latest order, price and link before sending."},
      {label: "Offer too broad", title: "Pause the send.", detail: "Even a relevant reminder should wait if the discount can apply to an unrelated order. Recheck the queue once the offer is fixed."},
    ],
  },
  "feedback-system": {
    heading: "When would the survey arrive?",
    scenario: "The driver books on Monday. The shop finishes on Thursday. Payment clears on Friday.",
    prompt: "Start a sample one-day delay from…",
    options: [
      {label: "Order date", title: "Tuesday · Too early", detail: "The appointment is still two days away. The driver can’t rate the work yet."},
      {label: "Completion", title: "Friday · Visit context", detail: "Thursday is the service date support should see. Completion alone doesn’t confirm when payment came through."},
      {label: "Payment", title: "Saturday · After payment", detail: "Friday starts the delay. Thursday stays on the record so support can ask about the correct visit."},
    ],
  },
  "lifecycle-systems": {
    heading: "What can we tell the driver?",
    scenario: "A driver requests a walk-in oil change. The next message depends on what the shop and the payment record confirm.",
    prompt: "Choose the latest evidence",
    options: [
      {label: "Requested", title: "Send visit instructions.", detail: "We know where the driver plans to go. It’s too soon to send a receipt or mark an oil change complete."},
      {label: "Work done", title: "Record the oil change.", detail: "The shop confirms the work. Use the service date for maintenance history and wait for payment before sending a receipt."},
      {label: "Paid", title: "Send a receipt.", detail: "Use the payment record for the amount paid. Keep the date the shop completed the work in the service history."},
    ],
  },
};

function VisitDates({ selected }: { selected: number }) {
  return (
    <ol className="visit-dates" aria-label="Sample visit dates">
      {["Mon", "Thu", "Fri"].map((day, index) => (
        <li key={day} aria-current={selected === index ? "step" : undefined}>
          <b className="mono">{day}</b><span>{["Booked", "Serviced", "Paid"][index]}</span>
        </li>
      ))}
    </ol>
  );
}

export default function DecisionDemo({slug}: {slug: string}) {
  const [index,setIndex] = useState(0);
  const example = decisions[slug];
  const selected = example.options[index];
  return (
    <div className="demo-window decision-demo">
      <span className="demo-small-label">Sample scenario</span>
      <h4>{example.heading}</h4>
      {slug === "feedback-system" ? <VisitDates selected={index}/> :
        <div className="decision-art" aria-hidden="true">{slug === "declined-services" ? <FilterArt/> : <VehicleArt/>}</div>}
      <p>{example.scenario}</p>
      <div className="decision-question">{example.prompt}</div>
      <div className="demo-options" role="group" aria-label={example.prompt}>
        {example.options.map((option,i) => (
          <button type="button" key={option.label} aria-pressed={i===index} onClick={() => setIndex(i)}>{option.label}</button>
        ))}
      </div>
      <div className="decision-result" role="status" aria-atomic="true">
        <b>{selected.title}</b><p>{selected.detail}</p>
      </div>
    </div>
  );
}
