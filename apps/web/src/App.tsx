import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Archive,
  ArrowDownUp,
  ArrowRight,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Inbox,
  LifeBuoy,
  ListFilter,
  Search,
  ShieldCheck,
  Sparkles,
  Tag,
  UserRound,
  X,
} from "lucide-react";

type TicketStatus = "Needs review" | "In progress" | "Resolved";
type Risk = "Low" | "Medium" | "High";
type Ticket = {
  id: string;
  initials: string;
  name: string;
  subject: string;
  preview: string;
  time: string;
  category: string;
  status: TicketStatus;
  risk: Risk;
  color: string;
};
type TicketContext = {
  email: string;
  order: string;
  orderDate: string;
  product: string;
  amount: string;
  fulfillment: string;
  policy: string;
  policyNote: string;
  suggestion: string;
  draft: string;
};

const initialTickets: Ticket[] = [
  {
    id: "TK-2048",
    initials: "JM",
    name: "Jordan Miller",
    subject: "Package marked delivered, but nothing arrived",
    preview:
      "Hi, I got the delivery notification this morning but I’ve checked around the house and can’t find it anywhere…",
    time: "12 min ago",
    category: "Delivery",
    status: "Needs review",
    risk: "Low",
    color: "lavender",
  },
  {
    id: "TK-2047",
    initials: "AS",
    name: "Avery Smith",
    subject: "Requesting a refund outside the return window",
    preview:
      "I know it’s been a while, but the headphones stopped working last week. Is there any way to get my money back?",
    time: "38 min ago",
    category: "Refund",
    status: "Needs review",
    risk: "High",
    color: "peach",
  },
  {
    id: "TK-2046",
    initials: "RC",
    name: "Riley Chen",
    subject: "Wrong size received in my order",
    preview:
      "I ordered a medium but received a small. I’d love to get the right size before my trip next week.",
    time: "1 hr ago",
    category: "Order issue",
    status: "In progress",
    risk: "Medium",
    color: "mint",
  },
  {
    id: "TK-2045",
    initials: "MP",
    name: "Morgan Patel",
    subject: "Can I change my shipping address?",
    preview:
      "My order hasn’t shipped yet and I just realized the address is outdated. Can you help?",
    time: "2 hrs ago",
    category: "Order change",
    status: "Needs review",
    risk: "Medium",
    color: "blue",
  },
  {
    id: "TK-2044",
    initials: "TW",
    name: "Taylor Wilson",
    subject: "Product arrived with damaged packaging",
    preview:
      "The box was pretty crushed when it arrived. The product seems okay, but I wanted to let you know.",
    time: "3 hrs ago",
    category: "Product",
    status: "Resolved",
    risk: "Low",
    color: "yellow",
  },
  {
    id: "TK-2043",
    initials: "SK",
    name: "Sam Kim",
    subject: "Charged twice for the same order",
    preview:
      "I see two charges on my card for a single order. Could someone take a look?",
    time: "Yesterday",
    category: "Billing",
    status: "Needs review",
    risk: "High",
    color: "pink",
  },
];

const ticketContext: Record<string, TicketContext> = {
  "TK-2048": {
    email: "jordan.miller@example.test",
    order: "ORD-8291",
    orderDate: "Oct 16, 2024",
    product: "Everyday Essentials",
    amount: "$48.00",
    fulfillment: "Marked delivered · Oct 21",
    policy: "Delivery not received",
    policyNote:
      "Ask the customer to check nearby safe places. If the parcel is still missing after 24 hours, route to the delivery team. Do not promise a replacement before carrier review.",
    suggestion:
      "Check the delivery details and share the next steps with the customer. This routine case may be suitable for a standard response.",
    draft:
      "Hi Jordan, I’m sorry your package hasn’t turned up. Sometimes carriers mark a parcel delivered a little early. Could you check with anyone at home and nearby safe places? If it’s still missing after 24 hours, reply here and we’ll look into it with the carrier.",
  },
  "TK-2047": {
    email: "avery.smith@example.test",
    order: "ORD-8120",
    orderDate: "Sep 02, 2024",
    product: "Studio Headphones",
    amount: "$129.00",
    fulfillment: "Delivered · Sep 06",
    policy: "Returns and warranty",
    policyNote:
      "Standard returns are accepted within 30 days. Faults reported outside this window require warranty eligibility review. Do not promise a refund or replacement until the purchase and warranty are checked.",
    suggestion:
      "This request is outside the standard return window and reports a product fault. Route to a specialist to review warranty options before making a commitment.",
    draft:
      "Hi Avery, I’m sorry the headphones have stopped working. I can see this order is outside our standard return window, so I can’t promise a refund yet. I’ll ask our team to review the purchase and warranty options and follow up with the available next steps.",
  },
  "TK-2046": {
    email: "riley.chen@example.test",
    order: "ORD-8264",
    orderDate: "Oct 18, 2024",
    product: "Trail Runner — Small",
    amount: "$76.00",
    fulfillment: "Delivered · Oct 20",
    policy: "Incorrect item received",
    policyNote:
      "Verify the shipped item and available stock before arranging an exchange. A return label may be offered after the item is confirmed.",
    suggestion:
      "The reported size differs from the order. Verify the item and stock before offering an exchange; avoid confirming delivery timing until checked.",
    draft:
      "Hi Riley, I’m sorry you received the wrong size. I’ll verify the item sent and check whether a medium is available. Once confirmed, I can share the exchange options and expected timing.",
  },
  "TK-2045": {
    email: "morgan.patel@example.test",
    order: "ORD-8308",
    orderDate: "Oct 20, 2024",
    product: "Canvas Weekender",
    amount: "$94.00",
    fulfillment: "Label created · not yet collected",
    policy: "Address changes",
    policyNote:
      "An address can only be changed before carrier collection. Verify fulfillment status first; never expose or edit payment details as part of an address change.",
    suggestion:
      "The carrier has not collected the parcel yet. Verify the fulfillment status before advising whether an address change can be made.",
    draft:
      "Hi Morgan, thanks for letting us know. The latest order update shows a shipping label has been created. I’ll verify whether the parcel has been handed to the carrier; address changes are only possible before collection. I’ll let you know what options are available.",
  },
  "TK-2044": {
    email: "taylor.wilson@example.test",
    order: "ORD-8257",
    orderDate: "Oct 15, 2024",
    product: "Ceramic Pour-over Set",
    amount: "$42.00",
    fulfillment: "Delivered · Oct 19",
    policy: "Packaging damage",
    policyNote:
      "If the product is undamaged, acknowledge the report and ask whether the customer needs further help. Replacement decisions require evidence of product damage.",
    suggestion:
      "Acknowledge the packaging concern and confirm the product is okay. No replacement is indicated unless the item itself is damaged.",
    draft:
      "Hi Taylor, thanks for letting us know about the packaging. I’m glad the product appears to be okay. If you notice any damage to the item itself or need further help, reply here and we’ll take a closer look.",
  },
  "TK-2043": {
    email: "sam.kim@example.test",
    order: "ORD-8230",
    orderDate: "Oct 12, 2024",
    product: "Desk Lamp",
    amount: "$58.00",
    fulfillment: "Delivered · Oct 17",
    policy: "Duplicate charges",
    policyNote:
      "Compare order records with payment authorization and settlement status. Pending authorizations may disappear automatically. Never confirm a refund until a duplicate settled charge is verified.",
    suggestion:
      "Billing discrepancies need payment review. Ask a specialist to verify whether both entries settled before discussing a refund.",
    draft:
      "Hi Sam, I understand why two entries for one order would be concerning. One may be a temporary authorization, but we’ll need to verify the payment status before confirming that. I’ve flagged this for our billing team to review.",
  },
};

const filters = [
  "All tickets",
  "Needs review",
  "In progress",
  "Resolved",
] as const;
type Filter = (typeof filters)[number];
const riskFilters = ["All risks", "Low", "Medium", "High"] as const;
type RiskFilter = (typeof riskFilters)[number];

function App() {
  const [tickets, setTickets] = useState(initialTickets);
  const [filter, setFilter] = useState<Filter>("All tickets");
  const [riskFilter, setRiskFilter] = useState<RiskFilter>("All risks");
  const [riskMenuOpen, setRiskMenuOpen] = useState(false);
  const [selected, setSelected] = useState("TK-2048");
  const [query, setQuery] = useState("");
  const [showDetail, setShowDetail] = useState(false);
  const [drafts, setDrafts] = useState(() =>
    Object.fromEntries(
      Object.entries(ticketContext).map(([id, context]) => [id, context.draft]),
    ),
  );
  const todayLabel = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })
    .format(new Date())
    .toUpperCase();
  const visible = useMemo(
    () =>
      tickets.filter(
        (ticket) =>
          (filter === "All tickets" || ticket.status === filter) &&
          (riskFilter === "All risks" || ticket.risk === riskFilter) &&
          `${ticket.name} ${ticket.subject} ${ticket.id}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [tickets, filter, riskFilter, query],
  );
  const active = visible.find((ticket) => ticket.id === selected) ?? visible[0];
  const count = (status: TicketStatus) =>
    tickets.filter((ticket) => ticket.status === status).length;
  const riskCount = (risk: Risk) =>
    tickets.filter((ticket) => ticket.risk === risk).length;

  function updateSelected(status: TicketStatus) {
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === active?.id ? { ...ticket, status } : ticket,
      ),
    );
  }

  return (
    <div className="app-shell">
      <aside className="rail">
        <div className="brand-mark">
          <LifeBuoy size={22} strokeWidth={2.4} />
        </div>
        <div className="rail-rule" />
        <button className="rail-button active" aria-label="Inbox">
          <Inbox size={19} />
        </button>
        <button className="rail-button" aria-label="Archive">
          <Archive size={19} />
        </button>
        <div className="rail-spacer" />
        <button className="rail-button" aria-label="Help">
          <CircleHelp size={19} />
        </button>
        <button className="profile-mini" aria-label="Profile">
          JD
        </button>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Workspace</span>
            <span className="crumb-slash">/</span>
            <strong>Inbox</strong>
            <ChevronDown size={14} />
          </div>
          <div className="topbar-right">
            <span className="demo-chip">
              <span className="demo-dot" /> Demo workspace
            </span>
            <span className="top-divider" />
            <button className="top-icon" aria-label="Help">
              <CircleHelp size={17} />
            </button>
            <button className="agent-pill">
              <span className="agent-avatar">JD</span>
              <span>Jamie Davis</span>
              <ChevronDown size={14} />
            </button>
          </div>
        </header>

        <div className="page-body">
          <div className="page-heading">
            <div>
              <p className="eyebrow">{todayLabel}</p>
              <h1>
                Welcome back, Jamie <span className="wave">✳</span>
              </h1>
              <p className="heading-sub">
                Here’s what needs your attention today.
              </p>
            </div>
            <button className="outline-button">
              <Clock3 size={15} /> Activity
            </button>
          </div>
          <div className="safety-banner">
            <ShieldCheck size={16} />
            <span>
              Demo environment — synthetic data only. No messages are sent and
              no actions are executed.
            </span>
            <button aria-label="Dismiss notice">
              <X size={15} />
            </button>
          </div>

          <div className="sample-outcomes-heading">
            <span>Sample outcomes</span>
            <span className="sample-data-chip">
              <Sparkles size={12} /> Seeded demo data
            </span>
          </div>
          <section
            className="stats-grid"
            aria-label="Sample outcomes from seeded demo tickets"
          >
            <article className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Total sample tickets</span>
                <span className="stat-icon lavender-icon">
                  <Inbox size={16} />
                </span>
              </div>
              <strong>{tickets.length}</strong>
              <span className="stat-note">Fixed seeded queue</span>
            </article>
            <article className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Needs review</span>
                <span className="stat-icon amber-icon">
                  <AlertTriangle size={16} />
                </span>
              </div>
              <strong>{count("Needs review")}</strong>
              <span className="stat-note">Sample tickets awaiting review</span>
            </article>
            <article className="stat-card">
              <div className="stat-top">
                <span className="stat-label">In progress</span>
                <span className="stat-icon blue-icon">
                  <Clock3 size={16} />
                </span>
              </div>
              <strong>{count("In progress")}</strong>
              <span className="stat-note">Sample tickets being handled</span>
            </article>
            <article className="stat-card">
              <div className="stat-top">
                <span className="stat-label">Resolved in demo</span>
                <span className="stat-icon green-icon">
                  <Check size={16} />
                </span>
              </div>
              <strong>{count("Resolved")}</strong>
              <span className="stat-note">
                Demo status only · no actions sent
              </span>
            </article>
          </section>

          <section className="queue-panel">
            <div className="queue-heading">
              <div>
                <h2>
                  Your queue{" "}
                  <span className="total-pill">{visible.length}</span>
                </h2>
                <p>
                  {visible.length} matching · {tickets.length} seeded sample
                  tickets
                </p>
              </div>
              <div className="risk-filter-wrap">
                <button
                  className={`filter-button ${riskFilter !== "All risks" ? "filter-active" : ""}`}
                  aria-expanded={riskMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setRiskMenuOpen((open) => !open)}
                >
                  <ListFilter size={15} /> Risk{" "}
                  {riskFilter !== "All risks" && (
                    <span className="filter-count">1</span>
                  )}
                  <ChevronDown size={13} />
                </button>
                {riskMenuOpen && (
                  <div
                    className="risk-menu"
                    role="group"
                    aria-label="Filter by risk"
                  >
                    <span className="risk-menu-title">RISK LEVEL</span>
                    {riskFilters.map((item) => (
                      <button
                        key={item}
                        className={`risk-option ${riskFilter === item ? "chosen" : ""}`}
                        aria-pressed={riskFilter === item}
                        onClick={() => {
                          setRiskFilter(item);
                          setRiskMenuOpen(false);
                        }}
                      >
                        <span
                          className={`risk-option-dot ${item.toLowerCase().replace(" ", "-")}`}
                        />
                        {item}
                        <span className="risk-option-count">
                          {item === "All risks"
                            ? tickets.length
                            : riskCount(item as Risk)}
                        </span>
                        {riskFilter === item && <Check size={13} />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="queue-toolbar">
              <div
                className="tabs"
                role="tablist"
                aria-label="Filter tickets by status"
              >
                {filters.map((item) => (
                  <button
                    key={item}
                    role="tab"
                    aria-selected={filter === item}
                    className={`tab ${filter === item ? "selected" : ""}`}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                    <span className="tab-count">
                      {item === "All tickets"
                        ? tickets.length
                        : count(item as TicketStatus)}
                    </span>
                  </button>
                ))}
              </div>
              <div className="search-sort">
                <label className="search-box">
                  <Search size={15} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search tickets…"
                    aria-label="Search tickets"
                  />
                </label>
                <button className="sort-button" aria-label="Sort tickets">
                  <ArrowDownUp size={16} />
                </button>
              </div>
            </div>
            <div className="ticket-list">
              {visible.map((ticket) => (
                <button
                  key={ticket.id}
                  className={`ticket-row ${(active?.id ?? selected) === ticket.id ? "current" : ""}`}
                  aria-pressed={(active?.id ?? selected) === ticket.id}
                  aria-controls="selected-ticket-details"
                  onClick={() => {
                    setSelected(ticket.id);
                    setShowDetail(true);
                  }}
                >
                  <span className={`customer-avatar ${ticket.color}`}>
                    {ticket.initials}
                  </span>
                  <span className="ticket-main">
                    <span className="ticket-subject">{ticket.subject}</span>
                    <span className="ticket-meta">
                      <span className="ticket-name">{ticket.name}</span>
                      <span className="meta-dot">·</span>
                      <span>{ticket.id}</span>
                    </span>
                    <span className="ticket-preview">{ticket.preview}</span>
                  </span>
                  <span className="ticket-side">
                    <span className="ticket-time">{ticket.time}</span>
                    <span
                      className={`status-badge ${ticket.status.toLowerCase().replace(" ", "-")}`}
                    >
                      {ticket.status === "Needs review" && (
                        <span className="status-dot" />
                      )}
                      {ticket.status}
                    </span>
                    <span className={`risk-label ${ticket.risk.toLowerCase()}`}>
                      <span className="risk-dot" />
                      {ticket.risk} risk
                    </span>
                  </span>
                  <ArrowRight className="row-arrow" size={16} />
                </button>
              ))}
              {visible.length === 0 && (
                <div className="empty-state">
                  <Search size={22} />
                  <strong>No tickets found</strong>
                  <span>Try another search or status filter.</span>
                </div>
              )}
            </div>
            <footer className="queue-footer">
              <span>
                Showing <strong>{visible.length}</strong> matching tickets ·{" "}
                <strong>{tickets.length}</strong> total in sample queue
              </span>
              <span>
                <span className="sample-label">
                  <Sparkles size={12} /> Seeded sample queue
                </span>
              </span>
            </footer>
          </section>
          <p className="footer-note">
            <ShieldCheck size={13} /> Suggestions are deterministic demo
            content. Decisions remain with you.
          </p>
        </div>
      </main>

      {active && (
        <aside
          id="selected-ticket-details"
          className={`detail-panel ${showDetail ? "mobile-open" : ""}`}
          aria-label="Selected ticket details"
        >
          <div className="detail-top">
            <span className="detail-kicker">SELECTED TICKET</span>
            <button
              className="detail-close"
              onClick={() => setShowDetail(false)}
              aria-label="Close ticket details"
            >
              <X size={17} />
            </button>
          </div>
          <div className="detail-content">
            <div className="detail-ticket-id">
              <span>
                {active.id} · {active.category}
              </span>
              <span className={`risk-label ${active.risk.toLowerCase()}`}>
                <span className="risk-dot" />
                {active.risk} risk
              </span>
            </div>
            <h2>{active.subject}</h2>
            <div className="detail-customer">
              <span className={`customer-avatar ${active.color}`}>
                {active.initials}
              </span>
              <span>
                <strong>{active.name}</strong>
                <small>{ticketContext[active.id].email}</small>
              </span>
              <button aria-label="Customer profile">
                <UserRound size={16} />
              </button>
            </div>
            <div className="detail-divider" />
            <div className="detail-section">
              <span className="section-label">LATEST MESSAGE</span>
              <p className="message-text">
                “{active.preview.replace("…", "")}”
              </p>
              <span className="message-time">Received {active.time}</span>
            </div>
            <div className="detail-section order-card">
              <div className="section-title">
                <span className="section-label">RELATED ORDER</span>
                <span className="order-status">
                  <span className="status-dot" />{" "}
                  {ticketContext[active.id].fulfillment.split(" · ")[0]}
                </span>
              </div>
              <div className="order-line">
                <span className="product-thumb">
                  <Tag size={17} />
                </span>
                <span>
                  <strong>{ticketContext[active.id].product}</strong>
                  <small>
                    Order #{ticketContext[active.id].order} ·{" "}
                    {ticketContext[active.id].orderDate}
                  </small>
                </span>
              </div>
              <div className="order-foot">
                <span>Order total</span>
                <strong>{ticketContext[active.id].amount}</strong>
              </div>
              <div className="order-fulfillment">
                {ticketContext[active.id].fulfillment}
              </div>
            </div>
            <div className="policy-card">
              <div className="policy-heading">
                <ShieldCheck size={14} />
                <span>
                  <strong>POLICY REFERENCE</strong>
                  <small>{ticketContext[active.id].policy}</small>
                </span>
              </div>
              <p>{ticketContext[active.id].policyNote}</p>
            </div>
            <div className="suggestion-card">
              <div className="suggestion-heading">
                <span className="suggestion-icon">
                  <Sparkles size={15} />
                </span>
                <span>
                  <strong>Suggested next step</strong>
                  <small>Deterministic demo suggestion</small>
                </span>
              </div>
              <p>{ticketContext[active.id].suggestion}</p>
              <div className="confidence">
                <span>Demo confidence · illustrative</span>
                <strong>
                  {active.risk === "Low"
                    ? "92%"
                    : active.risk === "Medium"
                      ? "74%"
                      : "48%"}
                </strong>
              </div>
              <div className="confidence-track">
                <span
                  style={{
                    width:
                      active.risk === "Low"
                        ? "92%"
                        : active.risk === "Medium"
                          ? "74%"
                          : "48%",
                  }}
                />
              </div>
            </div>
            <label className="draft-editor">
              <span className="section-label">
                DRAFT REPLY <span className="editable-tag">EDITABLE</span>
              </span>
              <textarea
                value={drafts[active.id]}
                onChange={(event) =>
                  setDrafts((current) => ({
                    ...current,
                    [active.id]: event.target.value,
                  }))
                }
                aria-label={`Edit draft reply for ${active.id}`}
              />
              <small>Draft only · not sent to the customer</small>
            </label>
            <div className="policy-note">
              <ShieldCheck size={15} />
              <span>
                <strong>Human stays in control</strong>
                <small>
                  No reply or business action is sent from this demo.
                </small>
              </span>
            </div>
          </div>
          <div className="detail-actions">
            <button
              className="secondary-action"
              onClick={() => updateSelected("In progress")}
            >
              Keep in progress
            </button>
            <button
              className="primary-action"
              onClick={() =>
                updateSelected(
                  active.risk === "Low" ? "Resolved" : "Needs review",
                )
              }
            >
              {active.risk === "Low" ? "Mark resolved" : "Send for review"}{" "}
              <ArrowRight size={15} />
            </button>
            <small>
              {active.risk === "Low"
                ? "Demo status only"
                : "Review required for this risk level"}
            </small>
          </div>
        </aside>
      )}
    </div>
  );
}

export default App;
