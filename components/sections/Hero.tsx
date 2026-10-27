import type { CSSProperties } from "react";
import { Icon, Logo } from "@/components/Icon";
import { Typewriter } from "@/components/Typewriter";
import { contactHref } from "@/lib/content";

// Sample data for the phone mockup (fictional). Stage colours match
// getCaseStageColor in e-legal/app/(home)/home/index.tsx.
const todaysHearings = ["Rahman vs. State", "Akter vs. Akter", "Delta Builders vs. Mia"];

const mockCases = [
  {
    title: "State vs. Karim & others",
    stage: "Further Hearing",
    stageColor: "#0284C7",
    court: "Metropolitan Sessions Court",
    initials: "MS",
    caseNo: "2026/0412",
    next: "Nov 12, 2026",
  },
  {
    title: "Hossain vs. Hossain",
    stage: "Preliminary Hearing",
    stageColor: "#0D9488",
    court: "Family Court, Chattogram",
    initials: "FC",
    caseNo: "2026/0187",
    next: "Dec 03, 2026",
  },
  {
    title: "Nur Traders vs. Rahim",
    stage: "Appeal Hearing",
    stageColor: "#7C3AED",
    court: "District Judge Court, Dhaka",
    initials: "DJ",
    caseNo: "2025/0963",
    next: "Nov 20, 2026",
  },
];

// The app's five tab icons: Home (focused, from assets/svg/home-icon.svg),
// New Case (assets/svg/new-case-alt-icon.svg), All Cases, Packages and Profile.
function TabIcons() {
  const outline = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <>
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M2.335 7.875c-.54 1.127-.35 2.446.03 5.083l.278 1.937c.487 3.388.731 5.081 1.906 6.093S7.447 22 10.894 22h2.212c3.447 0 5.17 0 6.345-1.012s1.419-2.705 1.906-6.093l.279-1.937c.38-2.637.57-3.956.029-5.083s-1.691-1.813-3.992-3.183l-1.385-.825C14.2 2.622 13.154 2 12 2s-2.199.622-4.288 1.867l-1.385.825c-2.3 1.37-3.451 2.056-3.992 3.183M8.25 18a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75"
        />
      </svg>
      <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 21, height: 21 }}>
        <path d="M7.007 12a.75.75 0 0 1 .75-.75h3.493V7.757a.75.75 0 0 1 1.5 0v3.493h3.493a.75.75 0 1 1 0 1.5H12.75v3.493a.75.75 0 0 1-1.5 0V12.75H7.757a.75.75 0 0 1-.75-.75" />
        <path
          fillRule="evenodd"
          d="M7.317 3.769a42.5 42.5 0 0 1 9.366 0c1.827.204 3.302 1.643 3.516 3.48c.37 3.157.37 6.346 0 9.503c-.215 1.837-1.69 3.275-3.516 3.48a42.5 42.5 0 0 1-9.366 0c-1.827-.205-3.302-1.643-3.516-3.48a41 41 0 0 1 0-9.503c.214-1.837 1.69-3.276 3.516-3.48m9.2 1.49a41 41 0 0 0-9.034 0A2.486 2.486 0 0 0 5.29 7.424a39.4 39.4 0 0 0 0 9.154a2.486 2.486 0 0 0 2.193 2.164c2.977.332 6.057.332 9.034 0a2.486 2.486 0 0 0 2.192-2.164a39.4 39.4 0 0 0 0-9.154a2.486 2.486 0 0 0-2.192-2.163"
        />
      </svg>
      <svg viewBox="0 0 24 24" {...outline}>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M10.5 8.5h6M10.5 12h6M10.5 15.5h6" />
        <path d="M7.6 8.5h.01M7.6 12h.01M7.6 15.5h.01" strokeWidth={2.4} />
      </svg>
      <svg viewBox="0 0 24 24" {...outline} style={{ width: 20, height: 20 }}>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M7.5 15.5h9l.9-6.3-3 2.4L12 7.6l-2.4 4-3-2.4z" />
      </svg>
      <svg viewBox="0 0 24 24" {...outline}>
        <circle cx="12" cy="12" r="9.5" />
        <circle cx="12" cy="10" r="3.2" />
        <path d="M6.3 18.6c1.3-2.1 3.3-3.3 5.7-3.3s4.4 1.2 5.7 3.3" />
      </svg>
    </>
  );
}

function PhoneScreen() {
  return (
    <div className="screen">
      <div className="m-scroll">
        <div className="m-status">
          <span>9:41</span>
          <i />
        </div>
        <div className="m-hello">
          <Logo />
          <span>Hello Rahman</span>
        </div>
        <div className="m-title">
          <span>Manage Your</span>
          <span>Daily Cases</span>
        </div>

        <div className="m-today">
          <div className="m-today-head">
            <div className="m-today-label">
              <div className="m-ibox">
                <Icon name="calendar" />
              </div>
              Today&apos;s hearings
            </div>
            <span className="m-date">28 Oct</span>
          </div>
          <Typewriter texts={todaysHearings} />
          <div className="m-today-foot">
            <span>View court calendar</span>
            <Icon name="arrow" />
          </div>
        </div>

        <div className="m-tasks">
          <div className="m-ibox">
            <Icon name="checkSquare" />
          </div>
          <div>
            <b>
              Tasks · 4 open<em> · 1 overdue</em>
            </b>
            <span>Next: File vakalatnama · Today, 4:00 pm</span>
          </div>
        </div>

        <div className="m-brief">
          <div className="m-brief-head">
            <div>
              <span className="m-brief-icon">
                <Icon name="spark" />
              </span>
              AI case briefs
            </div>
            <Icon name="x" />
          </div>
          <h4>
            Your case, clear in an <em>AI brief</em>.
          </h4>
          <p>Review key facts and hearing history at a glance.</p>
          <div className="m-brief-btn">
            <span>Choose a case</span>
            <Icon name="arrowUpRight" />
          </div>
        </div>

        <div className="m-tabs">
          <span>Today&apos;s</span>
          <span className="on">Active</span>
          <span>All</span>
        </div>
        <div className="m-cases">
          {mockCases.map((c, i) => (
            <div className="m-case" key={c.title} style={{ "--i": i } as CSSProperties}>
              <div className="m-case-row">
                <b>{c.title}</b>
                <span className="m-stage" style={{ background: c.stageColor }}>
                  {c.stage}
                </span>
              </div>
              <div className="m-court">
                <span className="m-avatar">{c.initials}</span>
                {c.court}
              </div>
              <div className="m-caseno">Case No: {c.caseNo}</div>
              <div className="m-next">
                <span>Next Hearing Date: {c.next}</span>
                <i>
                  <Icon name="calendarPlus" />
                </i>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="m-ask">
        <Icon name="messageText" />
        Ask AI
      </div>
      <div className="m-tabbar">
        <TabIcons />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="reveal">
          <span className="pill">
            <b>Mobile app</b> Built for lawyers in Bangladesh
          </span>
          <h1>
            The legal practice, <em>in one pocket.</em>
          </h1>
          <p className="lead">
            E-Legal replaces the paper case diary, the scattered client ledgers and the guesswork of generic chatbots
            with one bilingual app: case management, hearing schedules, client fees and AI legal research that cites
            the actual law.
          </p>
          <div className="cta">
            <a className="btn btn-primary" href={contactHref}>
              Request the investor deck <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-ghost" href="#product">
              See the product
            </a>
          </div>
          <div className="hero-facts">
            <span>
              <Icon name="globe" />
              English · <span className="bn">বাংলা</span> · Banglish
            </span>
            <span>
              <Icon name="shield" />
              Every AI answer is checked against its source
            </span>
            <span>
              <Icon name="wallet" />
              bKash &amp; card payments
            </span>
          </div>
        </div>

        {/* Animated on load by the keyframes in globals.css, not by ScrollReveal. */}
        <div className="phone-stage" aria-hidden="true">
          <div className="phone-wrap">
            <div className="phone">
              <PhoneScreen />
            </div>
            <div className="float-card float-a">
              <div className="ic">
                <Icon name="spark" />
              </div>
              <b>AI case brief</b>
              <span>From 24 hearing notes, in Bangla or English.</span>
            </div>
            <div className="float-card float-b">
              <div className="ic">
                <Icon name="bell" />
              </div>
              <b>Reminder · 9:00 am</b>
              <span>Client payment due for Hossain vs. Hossain.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
