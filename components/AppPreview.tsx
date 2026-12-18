"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon, Logo, type IconName } from "@/components/Icon";

// A miniature of the web app (elegal-web: workspace-shell.tsx, overview-views.tsx,
// list-views.tsx, the billing page and the Ask AI sheet). Same layout, labels and
// palette; the firm, people and figures are fictional sample data.
//
// It plays one scene per feature card in the Product section, in the cards'
// order, and reports which card it is showing through `onFeature`:
//   0 Matter management Matters, scrolling the list
//   1 Hearing calendar  Calendar, with the month's hearings and deadlines
//   2 AI matter briefs  Ask AI summarises a matter
//   3 AI legal research Ask AI answers a legal question with a citation
//   4 Time & billing    Billing & time
//   5 Tasks & reminders the dashboard's upcoming tasks
// The server-rendered state is the first scene, so it reads fine without JS,
// and with reduced motion it stays there.

type Page = "dashboard" | "matters" | "calendar" | "billing";
type Target = Page | "ask" | "starter" | "send";
// `ai` is how far the Ask AI conversation has got (0 = panel closed):
// 1 welcome · 2–3 case brief · 4 typing · 5–6 legal question.
type Step = { page: Page; scroll: 0 | 1; ai: number; cursor: Target | null; click?: boolean; hold: number; feature: number };

const STEPS: Step[] = [
  // 0 Matter management
  { page: "matters", scroll: 0, ai: 0, cursor: "matters", click: true, hold: 2200, feature: 0 },
  { page: "matters", scroll: 1, ai: 0, cursor: "matters", hold: 2300, feature: 0 },
  // 1 Hearing calendar
  { page: "matters", scroll: 1, ai: 0, cursor: "calendar", hold: 950, feature: 0 },
  { page: "calendar", scroll: 0, ai: 0, cursor: "calendar", click: true, hold: 3800, feature: 1 },
  // 2 AI matter briefs
  { page: "calendar", scroll: 0, ai: 0, cursor: "ask", hold: 950, feature: 1 },
  { page: "calendar", scroll: 0, ai: 1, cursor: "ask", click: true, hold: 1400, feature: 2 },
  { page: "calendar", scroll: 0, ai: 1, cursor: "starter", hold: 950, feature: 2 },
  { page: "calendar", scroll: 0, ai: 2, cursor: "starter", click: true, hold: 1400, feature: 2 },
  { page: "calendar", scroll: 0, ai: 3, cursor: "starter", hold: 3600, feature: 2 },
  // 3 AI legal research
  { page: "calendar", scroll: 0, ai: 4, cursor: "send", hold: 2100, feature: 3 },
  { page: "calendar", scroll: 0, ai: 5, cursor: "send", click: true, hold: 1500, feature: 3 },
  { page: "calendar", scroll: 0, ai: 6, cursor: "send", hold: 3800, feature: 3 },
  // 4 Time & billing
  { page: "calendar", scroll: 0, ai: 0, cursor: "billing", hold: 950, feature: 3 },
  { page: "billing", scroll: 0, ai: 0, cursor: "billing", click: true, hold: 3800, feature: 4 },
  // 5 Tasks & reminders
  { page: "billing", scroll: 0, ai: 0, cursor: "dashboard", hold: 950, feature: 4 },
  { page: "dashboard", scroll: 0, ai: 0, cursor: "dashboard", click: true, hold: 1300, feature: 5 },
  { page: "dashboard", scroll: 1, ai: 0, cursor: "dashboard", hold: 3400, feature: 5 },
  { page: "dashboard", scroll: 1, ai: 0, cursor: "matters", hold: 950, feature: 5 },
];

const LEGAL_QUESTION = "How much notice must we give an employee with five years' service?";

const crumbs: Record<Page, string> = { dashboard: "Overview", matters: "Matters", calendar: "Calendar", billing: "Billing & time" };

const navGroups: { title: string; items: { label: string; icon: IconName; target?: Page }[] }[] = [
  {
    title: "Workspace",
    items: [
      { label: "Dashboard", icon: "dashboard", target: "dashboard" },
      { label: "Matters", icon: "fileText", target: "matters" },
      { label: "Solicitors", icon: "briefcase" },
      { label: "Clients", icon: "users" },
      { label: "Calendar", icon: "calendar", target: "calendar" },
    ],
  },
  {
    title: "Finance",
    items: [
      { label: "Billing & time", icon: "clock", target: "billing" },
      { label: "Invoices", icon: "fileText" },
      { label: "Accounts", icon: "wallet" },
    ],
  },
  {
    title: "Compliance & tools",
    items: [
      { label: "AML / KYC", icon: "shield" },
      { label: "AI assistant", icon: "spark" },
    ],
  },
];

type Tone = "neutral" | "danger" | "success" | "warning";

const summaries: { title: string; value: string; detail: string; icon: IconName; attention?: boolean }[] = [
  { title: "Active matters", value: "24", detail: "Across your workspace", icon: "fileText" },
  { title: "Unbilled time", value: "£8,420.50", detail: "37 entries pending billing", icon: "clock" },
  { title: "AML flags", value: "1", detail: "Review required", icon: "shield", attention: true },
];

const recent: { client: string; type: string; reference: string; description: string; status: string; tone: Tone; updated: string }[] = [
  { client: "Daniel Okafor", type: "Employment", reference: "EMP-2026-0143", description: "Unfair dismissal claim", status: "Urgent", tone: "danger", updated: "17/12/2026" },
  { client: "Northgate Traders Ltd", type: "Litigation", reference: "LIT-2025-0963", description: "Breach of contract claim, County Court", status: "In progress", tone: "neutral", updated: "16/12/2026" },
  { client: "Rebecca Hughes", type: "Family", reference: "FAM-2026-0187", description: "Financial remedy following divorce", status: "In progress", tone: "neutral", updated: "15/12/2026" },
  { client: "Priya Patel", type: "Conveyancing", reference: "CON-2026-0221", description: "Leasehold purchase", status: "Completed", tone: "success", updated: "11/12/2026" },
];

const tasks = [
  { title: "Exchange contracts · Patel", date: "15 Dec", overdue: true },
  { title: "Serve witness statements · Hughes", date: "22 Dec" },
  { title: "Lodge ET1 claim · Okafor", date: "8 Jan" },
];

const allMatters: { client: string; area: string; status: string; tone: Tone; activity: string }[] = [
  { client: "Daniel Okafor", area: "Employment", status: "Urgent", tone: "danger", activity: "17/12/2026" },
  { client: "Northgate Traders Ltd", area: "Litigation", status: "In progress", tone: "neutral", activity: "16/12/2026" },
  { client: "Rebecca Hughes", area: "Family", status: "In progress", tone: "neutral", activity: "15/12/2026" },
  { client: "Amira Haddad", area: "Property", status: "Awaiting client", tone: "warning", activity: "14/12/2026" },
  { client: "Thomas Wren", area: "Employment", status: "In progress", tone: "neutral", activity: "12/12/2026" },
  { client: "Priya Patel", area: "Conveyancing", status: "Completed", tone: "success", activity: "11/12/2026" },
  { client: "Calder Logistics plc", area: "Litigation", status: "In progress", tone: "neutral", activity: "09/12/2026" },
  { client: "Grace Liddell", area: "Family", status: "Awaiting client", tone: "warning", activity: "05/12/2026" },
  { client: "Owen Price", area: "Property", status: "In progress", tone: "neutral", activity: "02/12/2026" },
  { client: "Fenwick & Sons Ltd", area: "Litigation", status: "Completed", tone: "success", activity: "28/11/2026" },
];

const billingKpis: { title: string; value: string; detail: string; icon: IconName; tone: string }[] = [
  { title: "Work in Progress (WIP)", value: "£8,420.50", detail: "Unbilled tracked hours", icon: "clock", tone: "amber" },
  { title: "Total Invoiced", value: "£46,180.00", detail: "All invoice records", icon: "fileText", tone: "green" },
  { title: "Total Collected", value: "£39,760.00", detail: "Payments received", icon: "check", tone: "blue" },
];

const timeEntries: { date: string; earner: string; matter: string; duration: string; amount: string; status: string; tone: Tone }[] = [
  { date: "18/12/2026", earner: "Sarah Mitchell", matter: "Okafor · Draft ET1 particulars", duration: "2h 30m", amount: "£575.00", status: "Unbilled", tone: "warning" },
  { date: "17/12/2026", earner: "James Lowe", matter: "Northgate · Witness statement review", duration: "1h 45m", amount: "£402.50", status: "Unbilled", tone: "warning" },
  { date: "17/12/2026", earner: "Sarah Mitchell", matter: "Hughes · Form E disclosure", duration: "3h 00m", amount: "£690.00", status: "Billed", tone: "success" },
  { date: "16/12/2026", earner: "Leah Grant", matter: "Patel · Completion statement", duration: "0h 50m", amount: "£145.00", status: "Billed", tone: "success" },
  { date: "15/12/2026", earner: "James Lowe", matter: "Calder · Case management conference", duration: "2h 15m", amount: "£517.50", status: "Unbilled", tone: "warning" },
];

function Badge({ tone = "neutral", children }: { tone?: Tone; children: string }) {
  return <em className={`app-badge ${tone}`}>{children}</em>;
}

function PageHead({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="app-head">
      <div>
        <small>Workspace</small>
        <h5>{title}</h5>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <PageHead
        title="Welcome back, Sarah"
        description="Your matters, priorities, and practice at a glance."
        action={
          <span className="app-btn">
            View matters <Icon name="arrow" />
          </span>
        }
      />
      <div className="app-kpis">
        {summaries.map((s) => (
          <div className={s.attention ? "warn" : undefined} key={s.title}>
            <span>
              {s.title}
              <Icon name={s.icon} />
            </span>
            <b>{s.value}</b>
            <em>{s.detail}</em>
          </div>
        ))}
      </div>
      <div className="app-alert">
        <i>
          <Icon name="alert" />
        </i>
        <div>
          <b>Limitation date needs attention</b>
          <span>
            <strong>Daniel Okafor</strong> (EMP-2026-0143) has a limitation date on <strong>08/01/2027</strong>.
          </span>
        </div>
        <span className="app-btn">Draft document</span>
      </div>
      <div className="app-cols">
        <div className="app-panel">
          <div className="app-panel-head">
            <div>
              <h6>Recent matters</h6>
              <p>The latest work in your local overview.</p>
            </div>
            <span className="app-count">{recent.length} matters</span>
          </div>
          <ul className="app-matters">
            {recent.map((m) => (
              <li key={m.reference}>
                <div>
                  <b>
                    {m.client} <small>{m.type}</small>
                  </b>
                  <span>{m.reference}</span>
                  <span>{m.description}</span>
                </div>
                <div>
                  <Badge tone={m.tone}>{m.status}</Badge>
                  <span>Updated {m.updated}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="app-panel">
          <div className="app-panel-head">
            <div>
              <h6>Upcoming tasks</h6>
              <p>{tasks.length} tasks need your attention.</p>
            </div>
            <Icon name="clock" />
          </div>
          <ul className="app-tasks">
            {tasks.map((t) => (
              <li key={t.title}>
                <div>
                  <b>{t.title}</b>
                  <span className={t.overdue ? "late" : undefined}>{t.date}</span>
                </div>
                <i>Done</i>
                {t.overdue && (
                  <p>
                    <Icon name="alert" />
                    Overdue
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function Matters() {
  return (
    <>
      <PageHead
        title="Matters"
        description="Manage your cases, responsibilities and next steps."
        action={
          <span className="app-btn primary">
            <Icon name="plus" /> New Matter
          </span>
        }
      />
      <div className="app-filters">
        <span className="app-search">
          <Icon name="search" />
          Search matters by client, practice area, or fee earner...
        </span>
        <span className="app-select">All Statuses</span>
        <span className="app-select">All Areas</span>
      </div>
      <div className="app-panel">
        <table className="app-table">
          <thead>
            <tr>
              <th>Client Name</th>
              <th>Practice Area</th>
              <th>Status</th>
              <th>Last Activity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {allMatters.map((m) => (
              <tr key={m.client}>
                <td>
                  <b>{m.client}</b>
                </td>
                <td>{m.area}</td>
                <td>
                  <Badge tone={m.tone}>{m.status}</Badge>
                </td>
                <td>{m.activity}</td>
                <td>
                  <i className="app-more" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Billing() {
  return (
    <>
      <PageHead title="Billing & time" description="Record and review time saved to the firm billing service." />
      <div className="app-bill-kpis">
        {billingKpis.map((k) => (
          <div key={k.title}>
            <i className={k.tone}>
              <Icon name={k.icon} />
            </i>
            <span>{k.title}</span>
            <b>{k.value}</b>
            <em>{k.detail}</em>
          </div>
        ))}
      </div>
      <div className="app-panel">
        <table className="app-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Fee Earner</th>
              <th>Matter Details</th>
              <th className="r">Duration</th>
              <th className="r">Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {timeEntries.map((t) => (
              <tr key={t.date + t.matter}>
                <td>{t.date}</td>
                <td>{t.earner}</td>
                <td>
                  <b>{t.matter}</b>
                </td>
                <td className="r">{t.duration}</td>
                <td className="r">
                  <b>{t.amount}</b>
                </td>
                <td>
                  <Badge tone={t.tone}>{t.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

// December 2026 starts on a Tuesday; the app's grid starts on Monday.
const calendarEvents: Record<number, Tone> = { 3: "neutral", 10: "neutral", 15: "warning", 16: "neutral", 22: "warning", 23: "danger", 30: "neutral" };

const upcomingEvents: { title: string; priority: string; details: string; when: string; where: string }[] = [
  { title: "Serve witness statements · Hughes", priority: "Warning priority", details: "FAM-2026-0187 · Financial remedy", when: "Tue 22 Dec 2026, 16:00", where: "Family Court at Manchester" },
  { title: "Pre-trial review · Northgate Traders Ltd", priority: "Urgent priority", details: "LIT-2025-0963 · Breach of contract", when: "Wed 23 Dec 2026, 10:00", where: "County Court at Central London" },
  { title: "Completion call · Amira Haddad", priority: "Normal priority", details: "PROP-2026-0310 · Freehold sale", when: "Wed 30 Dec 2026, 11:30", where: "Video call" },
];

function Calendar() {
  return (
    <>
      <PageHead
        title="Calendar"
        description="Hearings, appointments and deadlines in your local calendar."
      />
      <div className="app-cal">
        <div className="app-panel app-month">
          <div className="app-month-head">
            <h6>December 2026</h6>
            <span className="app-btn">Next</span>
            <span className="app-btn primary">
              <Icon name="plus" /> Add Event
            </span>
          </div>
          <div className="app-days">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="app-dates">
            <i />
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
              const tone = calendarEvents[day];
              return (
                <span className={`${tone ?? ""}${day === 18 ? " today" : ""}`} key={day}>
                  {day}
                  {tone && <i />}
                </span>
              );
            })}
          </div>
        </div>
        <div className="app-events">
          <h6>Upcoming Events</h6>
          {upcomingEvents.map((e, i) => (
            <div className="app-panel app-event" key={e.title} style={{ "--i": i } as CSSProperties}>
              <i>
                <Icon name="calendar" />
              </i>
              <div>
                <b>{e.title}</b>
                <small>{e.priority}</small>
                <span>{e.details}</span>
                <span>{e.when}</span>
                <span>{e.where}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AiAnswer({ thinking, status, children }: { thinking: boolean; status: string; children: React.ReactNode }) {
  return (
    <div className="app-ai-a">
      <small>
        <Icon name="spark" /> Ask AI
      </small>
      {thinking ? (
        <p className="app-ai-thinking">
          <i />
          <i />
          <i />
          {status}
        </p>
      ) : (
        <div className="app-ai-reply">{children}</div>
      )}
    </div>
  );
}

// `jump` moves straight to a feature's first scene (the Product section's chips);
// a new `nonce` repeats a jump to the same feature. `paused` stops the loop.
export function AppPreview({
  onFeature,
  paused = false,
  jump,
}: {
  onFeature?: (feature: number) => void;
  paused?: boolean;
  jump?: { feature: number; nonce: number };
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [cursorAt, setCursorAt] = useState<{ x: number; y: number } | null>(null);
  const [clicks, setClicks] = useState(0);
  const [typed, setTyped] = useState(0);
  const s = STEPS[step];

  // The legal question is typed into the input before it is sent.
  useEffect(() => {
    if (s.ai !== 4) return setTyped(0);
    const timer = setInterval(() => setTyped((n) => Math.min(n + 1, LEGAL_QUESTION.length)), 26);
    return () => clearInterval(timer);
  }, [s.ai]);

  // Play only while the preview is on screen and the tab is visible; never with reduced motion.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    const sync = () => setRunning(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!jump) return;
    const first = STEPS.findIndex((candidate) => candidate.feature === jump.feature);
    if (first >= 0) setStep(first);
  }, [jump]);

  useEffect(() => {
    if (!running || paused) return;
    const timer = setTimeout(() => setStep((i) => (i + 1) % STEPS.length), s.hold);
    return () => clearTimeout(timer);
  }, [running, paused, step, s.hold]);

  // Tell the Product section which feature card this scene demonstrates.
  useEffect(() => {
    onFeature?.(s.feature);
  }, [onFeature, s.feature]);

  // Move the pointer to the element it is about to press; hide it when that
  // element isn't shown (the sidebar is hidden in the narrow layout).
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !s.cursor) return setCursorAt(null);
    const target = root.querySelector<HTMLElement>(`[data-target="${s.cursor}"]`);
    const box = target?.getBoundingClientRect();
    if (!target || !box || box.width === 0) return setCursorAt(null);
    const origin = root.getBoundingClientRect();
    setCursorAt({ x: box.left - origin.left + Math.min(box.width * 0.3, 40), y: box.top - origin.top + box.height * 0.55 });
    // No press on the very first render: the page has only just loaded.
    if (s.click && running) setClicks((n) => n + 1);
  }, [step, s.cursor, s.click, running]);

  return (
    <>
    <div className="browser-bar">
      <span className="browser-dots">
        <i />
        <i />
        <i />
      </span>
      <span className="browser-url">
        <Icon name="lock" />
        eLegal UK · {s.page === "dashboard" ? "Dashboard" : crumbs[s.page]}
      </span>
    </div>
    <div className="app" ref={rootRef}>
      <aside className="app-side">
        <div className="app-brand">
          <Logo />
          <span>
            eLegal<small>UK</small>
          </span>
        </div>
        <div className="app-firm">
          <small>Your workspace</small>
          <b>Mercer &amp; Lowe LLP</b>
        </div>
        <nav>
          {navGroups.map((group) => (
            <div key={group.title}>
              <h6>{group.title}</h6>
              {group.items.map((item) => (
                <span
                  className={item.target === s.page ? "on" : undefined}
                  data-target={item.target}
                  key={item.label}
                >
                  <Icon name={item.icon} />
                  {item.label}
                </span>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <div className="app-main">
        <header className="app-top">
          <div>
            <Icon name="panel" />
            <span>Workspace</span>
            <span>/</span>
            <b key={s.page}>{crumbs[s.page]}</b>
          </div>
          <div>
            <span>Friday 18 December 2026</span>
            <Icon name="moon" />
          </div>
        </header>

        <div className="app-pages">
          {(["dashboard", "matters", "calendar", "billing"] as const).map((page) => (
            <div className={`app-view${page === s.page ? " on" : ""}`} data-page={page} key={page}>
              <div className={`app-page${page === s.page && s.scroll ? " scrolled" : ""}`}>
                {page === "dashboard" ? (
                  <Dashboard />
                ) : page === "matters" ? (
                  <Matters />
                ) : page === "calendar" ? (
                  <Calendar />
                ) : (
                  <Billing />
                )}
              </div>
            </div>
          ))}
        </div>

        <span className="app-ask" data-target="ask">
          <Icon name="spark" />
          Ask AI
        </span>
      </div>

      <div className={`app-scrim${s.ai ? " on" : ""}`} />
      <aside className={`app-ai${s.ai ? " on" : ""}`}>
        <div className="app-ai-head">
          <div>
            <i>
              <Icon name="spark" />
            </i>
            <b>Ask AI</b>
          </div>
          <p>Your eLegal workspace, a conversation away.</p>
        </div>
        {/* Newest messages sit at the bottom; older ones scroll away above. */}
        <div className="app-ai-body">
          {s.ai === 1 && (
            <div className="app-ai-welcome">
              <h6>How can I help with your work?</h6>
              <p>Find a matter, check a record or review billing. Your workspace permissions apply to every answer.</p>
              <span>Show my matters</span>
              <span data-target="starter">Summarise the Okafor matter</span>
              <span>Show my recorded time report</span>
            </div>
          )}

          {s.ai >= 2 && <p className="app-ai-q">Summarise the Okafor matter</p>}
          {s.ai >= 2 && (
            <AiAnswer thinking={s.ai === 2} status="Reading the matter record…">
              <h6>Matter brief · Daniel Okafor</h6>
              <dl className="app-ai-card">
                <dt>Matter</dt>
                <dd>EMP-2026-0143 · Unfair dismissal</dd>
                <dt>Dismissed</dt>
                <dd>9 Oct 2026, after 5 years&apos; service</dd>
                <dt>Stage</dt>
                <dd>ET1 particulars drafted</dd>
                <dt>Limitation date</dt>
                <dd className="late">8 Jan 2027</dd>
              </dl>
              <p>Next step: lodge the ET1 claim before the limitation date. Witness evidence is still outstanding.</p>
            </AiAnswer>
          )}

          {s.ai >= 5 && <p className="app-ai-q">{LEGAL_QUESTION}</p>}
          {s.ai >= 5 && (
            <AiAnswer thinking={s.ai === 5} status="Reading the Employment Rights Act 1996…">
              <p>
                Under section 86 of the Employment Rights Act 1996, an employee with five years&apos; continuous
                employment is entitled to at least five weeks&apos; notice: one week for each complete year of service,
                from two years up to twelve.
              </p>
              <span className="app-ai-source">
                Employment Rights Act 1996, s. 86 <Icon name="arrowUpRight" />
              </span>
              <small className="app-ai-checked">Checked 18/12/2026, 09:41:12</small>
            </AiAnswer>
          )}
        </div>
        <div className="app-ai-input">
          <span>
            {s.ai === 4 ? <b>
                <span>{LEGAL_QUESTION.slice(0, typed)}</span>
              </b> : "Ask about your work…"}
            <i data-target="send">
              <Icon name="arrow" />
            </i>
          </span>
          <small>Check important details against the source.</small>
        </div>
      </aside>

      <span
        className={`app-cursor${cursorAt ? " on" : ""}`}
        style={cursorAt ? ({ "--x": `${cursorAt.x}px`, "--y": `${cursorAt.y}px` } as CSSProperties) : undefined}
      >
        <svg viewBox="0 0 24 24">
          <path d="M5 3l14 8.2-6.1 1.3 3.6 6.6-2.6 1.4-3.6-6.6L5.6 18z" />
        </svg>
        {clicks > 0 && <i key={clicks} />}
      </span>
    </div>
    </>
  );
}
