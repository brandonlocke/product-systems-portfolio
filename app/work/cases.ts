export type CaseStudy = {
  slug: string;
  navTitle: string;
  shortTitle: string;
  title: string;
  category: string;
  status: string;
  statusTone: "live" | "pilot" | "evolving";
  period: string;
  deck: string;
  proofValue?: string;
  proofLabel?: string;
  proofContext?: string;
  result: string;
  evidenceLimit: string;
  contribution: string;
  collaborators: string;
  challengeHeading: string;
  challenge: string[];
  decisionHeading?: string;
  decisions: { title: string; constraint: string; choice: string }[];
  outcome: string;
  outcomeDetail: string;
  detailLabel: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "booking-journey",
    navTitle: "Booking recovery",
    shortTitle: "The card was saved. The booking failed.",
    title: "If the 10 a.m. appointment disappears, why should a driver have to enter a card number again?",
    category: "Booking recovery",
    status: "Shipped",
    statusTone: "live",
    period: "Web and mobile",
    deck: "I worked with engineering to separate payment setup from appointment confirmation. Drivers can retry a booking without entering their card details again.",
    proofValue: "Web + mobile",
    proofLabel: "New and returning drivers",
    proofContext: "U.S. and Canada",
    result: "Drivers can retry confirmation with their saved payment method. Returning drivers can also skip steps when we already have the information we need.",
    evidenceLimit: "We shipped the recovery paths. Their effect on completed bookings still needs a comparison with the previous flow.",
    contribution: "I mapped which choices were still valid after each error, wrote the recovery rules and tested the flow for new and returning drivers across the U.S. and Canada.",
    collaborators: "Design, engineering and operations",
    challengeHeading: "Is it safe to try again?",
    challenge: [
      "A driver could choose a car, shop, service and time, then add a card and hit an error at the very end. A generic message left two questions unanswered. Did the card save? Did the appointment go through?",
      "Asking the driver to start over meant repeating work and potentially adding the same payment method twice. I needed a way to tell them exactly what had succeeded and what they still needed to do.",
    ],
    decisionHeading: "What should a driver have to do twice?",
    decisions: [
      { title: "Give the card and the appointment separate steps.", constraint: "One final button made the two actions look inseparable.", choice: "I defined a step to save or select a payment method before final review. The next action submits the appointment request, so retrying it leaves the saved card alone." },
      { title: "Only send someone back when we know what broke.", constraint: "An unavailable time and a general confirmation error need different responses.", choice: "I mapped a lost time slot back to scheduling. For an error we couldn’t identify, I specified a return to review with the valid details intact. Both paths are illustrated in the demo." },
      { title: "Apply the same rule to a return visit.", constraint: "Some drivers have one car on file. Others have several, or still need to provide contact details.", choice: "I defined when we could use saved details, when we needed a choice and when we had to ask for missing information." },
    ],
    outcome: "A retry can pick up where the booking stopped.",
    outcomeDetail: "The payment and confirmation changes shipped alongside the returning-driver flow. I’d follow failed attempts through the end of the session and check both completed bookings and duplicate payment-method entries. An easier retry should improve the first without increasing the second.",
    detailLabel: "See what stays and what changes after an error",
  },
  {
    slug: "membership",
    navTitle: "Membership",
    shortTitle: "When is a discount worth offering?",
    title: "For gig drivers, a day in the shop can mean a day without pay. Would they buy a membership to help with the cost of keeping their car on the road?",
    category: "Membership pricing",
    status: "Test launched",
    statusTone: "pilot",
    period: "December 2026",
    deck: "Before testing two prices for a gig driver membership, I calculated how much extra demand the discount would need to generate to cover the difference in dues.",
    proofValue: "50/50",
    proofLabel: "Invitation split",
    proofContext: "Regular price and introductory offer",
    result: "We sent the invitations. I set criteria for a small paid pilot based on how often drivers reserved a spot and whether new buyers showed interest at full price.",
    evidenceLimit: "A reservation shows interest. Paid enrollment would tell us who follows through. The calculator uses sample figures.",
    contribution: "I designed the pricing test and chose confirmed reservations per delivered invitation as the measure. I separated interest in upgrades from demand among drivers considering their first paid membership.",
    collaborators: "CarAdvise leadership",
    challengeHeading: "A longer list could still mean less revenue.",
    challenge: [
      "An introductory price could fill the pilot faster. It could also attract people who would only join at a discount, or lower the dues we collected from drivers who would have joined anyway.",
      "Before committing to a paid rollout, I wanted to know whether the regular price attracted new buyers and what the discount would have to earn back.",
    ],
    decisionHeading: "How I set the terms of the test",
    decisions: [
      { title: "Decide what counts before sending.", constraint: "A click might mean someone is curious about the offer. A confirmed reservation means they asked for a spot at the price they saw.", choice: "I split invitations evenly between the two prices. I included everyone who received an invitation in each group’s total, even if they never clicked." },
      { title: "Separate upgrades from new demand.", constraint: "A driver already paying for membership faces a different decision from someone considering a first subscription.", choice: "I’d look for full-price reservations from nonmembers before opening a paid pilot to new buyers. If interest came mainly from existing members, I’d investigate an upgrade first." },
      { title: "Calculate how much volume would make up the difference.", constraint: "A small increase in reservations could still leave a gap in dues.", choice: "I worked out the extra reservations needed if the same share in each group went on to pay for the same length of time. The paid pilot would test those assumptions." },
    ],
    outcome: "More people joined after the pop-up. Who stayed?",
    outcomeDetail: "In a separate analysis of our existing membership, one report counted people who joined shortly after seeing an offer. Another tracked retention across every channel. I worked with an analyst to follow the same U.S. web buyers from sign-up into our membership records.",
    detailLabel: "How we compared the two groups",
  },
  {
    slug: "rewards",
    navTitle: "Rewards",
    shortTitle: "If I cancel, do I get my points back?",
    title: "A driver books an oil change for next week using points. How do we keep those points from being spent twice and still give them back if the visit falls through?",
    category: "Retention & loyalty",
    status: "Launched",
    statusTone: "live",
    period: "Launched May 2026",
    deck: "I helped replace mileage rewards with points. I defined when to reserve points, when to spend them and when to return them to the driver.",
    proofValue: "$37,520",
    proofLabel: "in service credit redeemed",
    proofContext: "First 12 weeks after launch",
    result: "Rewards launched across product, checkout, admin, and lifecycle communications. In its first 12 weeks, customers redeemed $37,520 in value.",
    evidenceLimit: "These figures describe observed program activity. They do not establish an increase in retention caused by Rewards.",
    contribution: "I defined the MVP rules, customer behavior, lifecycle requirements, and launch operating model, then used production findings to inform follow-up work.",
    collaborators: "Engineering, design, CX, support, and lifecycle",
    challengeHeading: "A retention idea needed rules people could rely on.",
    challenge: [
      "The previous miles-based concept was hard to understand and weakly connected to the behaviors CarAdvise wanted to encourage. A replacement needed recognizable value and a clear path from earning to redemption.",
      "That value also had to survive the realities of checkout: changing services, cancellations, partner benefits, discounts, taxes, and fees. Every customer-facing promise needed matching operational behavior.",
    ],
    decisions: [
      { title: "Make the value easy to recognize.", constraint: "Customers needed to understand what a balance was worth before deciding whether to use it.", choice: "I specified a simple currency: 100 points equals $1 in service credit, earned through eligible spend and selected maintenance behaviors." },
      { title: "Define redemption before expanding earning.", constraint: "Points could be reserved, spent, or returned as an order changed. Ambiguity would undermine trust.", choice: "I defined reservation, cancellation, rounding, discount, and exclusion rules across product, checkout, admin, and communications." },
      { title: "Treat the launch as the start of learning.", constraint: "An MVP could validate operations without proving a retention effect.", choice: "I created training and a 30-day support model, translated ledger and redemption issues into follow-up work, and used observed earning patterns to shape the next roadmap questions." },
    ],
    outcome: "A live program, and a clearer next question.",
    outcomeDetail: "The first 12 weeks produced 100,717 ledger transactions and approximately 7,450 order-linked redemption transactions. Customers who earned beyond the introductory grant redeemed at 32.6%, compared with 0.35% among grant-only recipients. That association focused the next questions on repeat earning, clearer redemption value, and timely engagement. It was not treated as causal evidence of retention lift.",
    detailLabel: "Explore the program evidence",
  },
  {
    slug: "partner-referral",
    navTitle: "Partner referral",
    shortTitle: "Why am I picking a shop twice?",
    title: "You choose a repair shop on a partner’s map and tap “Compare prices.” The next screen asks for your ZIP code. What happened to the shop you picked?",
    category: "Partner referral",
    status: "Prototype",
    statusTone: "evolving",
    period: "Pilot proposed",
    deck: "I prototyped both sides of a referral so we could see what a driver loses when every shop shares the same link.",
    result: "I recommended a smaller first test using the existing sign-up flow. That would let us see where drivers leave before committing to guest checkout.",
    evidenceLimit: "The prototype shows how each path works. It can’t tell us which step actually costs us bookings.",
    contribution: "I built both sides of the referral to separate three reasons a driver might leave. They could lose the shop they chose, mistake a partial quote for a better deal or hesitate to create an account.",
    collaborators: "Product and partnerships",
    challengeHeading: "A second search or a sign-up problem?",
    challenge: [
      "A driver could lose the shop they picked, hit a request for an account or find that the shop only priced part of the work. All three could look like the same abandoned booking in a report.",
      "Moving sign-up later would take engineering time. It would do little for someone who never clicked the offer or couldn’t find their shop again.",
    ],
    decisionHeading: "What I needed to see before asking for a build",
    decisions: [
      { title: "Follow the click across both sites.", constraint: "A single link is easier to distribute. A link for each shop can preserve the driver’s choice.", choice: "I used AI to build a working version of the partner listing and the CarAdvise comparison. Reviewers could switch the link type while keeping the driver, shop and service the same." },
      { title: "Give the lowest estimate a harder test.", constraint: "Add a brake check to an oil change. Now the lowest number might just be missing a service.", choice: "I put complete estimates first and named the missing service on every partial one. I’d ask drivers which shop costs less. With only one complete quote, it’s too early to tell." },
      { title: "Keep the first pilot small.", constraint: "The prototype let drivers see prices before signing up. That was the more expensive path to build.", choice: "I proposed measuring the existing route first, from offer views through clicks, arrivals, sign-up, price comparison and paid service. I’d count returning drivers separately so signing in wouldn’t look like new demand." },
    ],
    outcome: "What would make guest checkout worth testing?",
    outcomeDetail: "If people click, arrive and leave at registration, I’d test showing estimates earlier. I’d compare paid bookings per referred visitor and watch for duplicate accounts. If few people even click, I’d work on the offer and its placement first.",
    detailLabel: "See how each drop-off changes the next test",
  },
  {
    slug: "declined-services",
    navTitle: "Declined Services",
    shortTitle: "Why we paused a repair reminder.",
    title: "A driver turns down a repair on Monday. By Friday they might have booked it somewhere else. What would make a reminder useful now?",
    category: "Lifecycle recovery",
    status: "Live",
    statusTone: "live",
    period: "October 2026 pilot",
    deck: "We paused when a discount could reach unrelated orders. I changed the checks we ran before asking drivers to reconsider a repair.",
    result: "We switched to a checkout code. We removed 11 messages from the queue before the first manual send, which processed 169 recipients. The reminder now runs automatically.",
    evidenceLimit: "Those counts describe the first send. The follow-up review gave me no basis to claim the reminder increased paid bookings.",
    contribution: "I defined which recommendation to show, what had to match at booking and when to hold a message. I worked with engineering on the offer and reviewed the first group before launch.",
    collaborators: "Engineering and operations",
    challengeHeading: "Declining a repair leaves the reason open.",
    challenge: [
      "The driver might need more time, a second opinion or a lower price. We knew which service they had declined. We didn’t know which of those problems, if any, a discount would solve.",
      "I started with what we could explain. The reminder named the service, connected it to the prior visit and showed a price at a shop where the driver could book.",
    ],
    decisionHeading: "What had to be true before we sent it",
    decisions: [
      { title: "Keep the same repair in view.", constraint: "A visit can produce several recommendations. A link to the wrong one would ask the driver to start over.", choice: "I specified one featured service and checked that the explanation, shop price and booking link all referred to that work." },
      { title: "Change how the discount worked.", constraint: "The automatic promotion could apply to an unrelated order.", choice: "We paused the rollout and moved to a code the driver could enter at checkout. I kept the first send manual so we could check the audience again." },
      { title: "Revisit the queue after the delay.", constraint: "A message can make sense when it enters the queue and become irrelevant while it waits.", choice: "I tightened the checks and reviewed the waiting messages before release. I’d also check for a later booking of the same work before sending another reminder." },
    ],
    outcome: "Would the repair have happened anyway?",
    outcomeDetail: "For the October review, the meaningful outcome was the same repair, on the same car, paid for through CarAdvise after the email. Work done elsewhere stays out of view. Even a matching order can’t tell us what the driver would have done without the reminder. I’d compare against a randomly selected group that receives no message before expanding the offer.",
    detailLabel: "See which later orders would count",
  },
  {
    slug: "feedback-system",
    navTitle: "Customer feedback",
    shortTitle: "Had the driver even visited the shop yet?",
    title: "In the orders we reviewed, about 47% of visits happened at least three days after the order was created. A survey sent the next day could arrive before the repair.",
    category: "Customer feedback",
    status: "Live",
    statusTone: "live",
    period: "2026 rollout",
    deck: "I found a gap between the order date and the visit, then defined which date should start a survey and which date support should see.",
    result: "The feedback workflow went live. Engineering later released the changes for recording payment and service timing.",
    evidenceLimit: "The 47% describes the gap between order creation and service. It doesn’t tell us how many surveys arrived early or whether scores improved.",
    contribution: "I designed the handoff from a survey response to the support team. During testing, I traced the dates behind the alerts and wrote separate requirements for payment and completion.",
    collaborators: "Customer support, operations and engineering",
    challengeHeading: "One visit had several dates.",
    challenge: [
      "When we moved the survey to Qualtrics, an order reaching paid status made it a candidate for follow-up. But a support ticket update could move the clock we used to time the email.",
      "The person calling a driver had a different question. They needed to know when the shop finished the work, even if payment came later.",
    ],
    decisionHeading: "Which clock should each team use?",
    decisions: [
      { title: "Start the survey delay at payment.", constraint: "A support update might reflect a new note on an old visit.", choice: "I specified that the delay should start when the order reached paid status. I also defined when to skip another survey for someone we’d recently contacted." },
      { title: "Show support when the work ended.", constraint: "An order created Monday could be for a Thursday repair.", choice: "I asked engineering to provide the actual completion time where available. I tied the response to the order and service so the person following up could start with the right visit." },
      { title: "Decide who acts on a response.", constraint: "A low score by itself gives a team little to investigate.", choice: "I mapped responses to follow-up owners and defined the order details they would receive. I kept the checks for missing or duplicate alerts separate from score reporting." },
    ],
    outcome: "How I’d verify the timing end to end",
    outcomeDetail: "I’d sample paid orders where the visit and payment fell on different days. For each one, I’d check when the survey went out, which visit appeared in the follow-up and whether support received one actionable record. An engineering release alone can’t verify all three.",
    detailLabel: "Trace one example from booking to follow-up",
  },
  {
    slug: "lifecycle-systems",
    navTitle: "Lifecycle data",
    shortTitle: "What does a walk-in request actually tell us?",
    title: "A driver taps a button to visit a shop, then changes plans. Which messages should they still get?",
    category: "Lifecycle infrastructure",
    status: "Cleanup released",
    statusTone: "live",
    period: "2026",
    deck: "I traced what a walk-in request could prove before letting it trigger a receipt, a survey or a change to the driver’s service history.",
    result: "Engineering retired outdated events and consolidated duplicate customer fields. I documented what each signal could support and which decisions still required a separate check.",
    evidenceLimit: "The cleanup made the system easier to inspect. I’d verify individual messages against order records before claiming fewer errors.",
    contribution: "I mapped product events to the messages and customer groups that depended on them. For each one, I asked what a driver had actually done and what the next message would assume.",
    collaborators: "Engineering, operations and customer support",
    challengeHeading: "A request is useful evidence of intent.",
    challenge: [
      "A driver who plans to walk in may need the shop address and instructions. The same tap tells us very little about whether they arrived, had the work done or paid.",
      "I found that a walk-in request could be read as a completed visit. That made a routine cleanup a question about what we could safely tell a customer.",
    ],
    decisionHeading: "How I decided which signals to trust",
    decisions: [
      { title: "Work backward from the message.", constraint: "“Here’s where to go” and “How was your visit?” require different evidence.", choice: "I documented what each message assumes. The request supports directions. For a receipt I’d check payment, and for a completed repair I’d look for evidence from the shop." },
      { title: "Check what would break before retiring a field.", constraint: "Two fields can look interchangeable while one still feeds a live message.", choice: "I traced their use in automations and customer groups before recommending which to keep. I flagged open questions separately so a cleanup wouldn’t silently change who got contacted." },
      { title: "Make the next review easier.", constraint: "Old templates and drafts sat beside the ones drivers still received.", choice: "I organized saved templates by purpose and status, checking exceptions across 325 template moves. That gave the team a way to find the message behind a customer report." },
    ],
    outcome: "The test I’d run before trusting a new message",
    outcomeDetail: "Start with drivers who requested a walk-in and never completed it. Compare the order history with the messages they received. Then repeat the check with paid visits to catch the opposite mistake, a useful receipt that never arrived.",
    detailLabel: "Compare the evidence behind three messages",
  },
];

export const findCase = (slug: string) => cases.find(item => item.slug === slug);
export const featuredCases = cases.slice(0, 3);
export const additionalCases = cases.slice(3, 5);
export const supportingCases = cases.slice(5);
