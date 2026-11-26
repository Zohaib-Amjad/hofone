import type { CSSProperties } from "react";

/** Connected intelligence: one record, one brain (Spring) */
export default function Connected() {
  return (
    <section className="uc c" id="connected" aria-label="Connected intelligence">
      <span className="ag-eb dk" data-r="">
        <i style={{ "--a": "#FF6B5E" } as CSSProperties} />
        Spring · ERP
      </span>
      {" "}
      <p className="uc-pre" data-r="">Everything in hof/one runs on</p>
      <h2 data-r="">Connected Intelligence</h2>
      <div className="uc-world" id="ucWorld">
        <svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="rimg" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#FF4D2E" />
              <stop offset=".22" stopColor="#F6B73C" />
              <stop offset=".5" stopColor="#FFFFFF" />
              <stop offset=".76" stopColor="#7FD1C7" />
              <stop offset="1" stopColor="#3D5BFF" />
            </linearGradient>
            <radialGradient id="haloG" cx="50%" cy="30%" r="60%">
              <stop offset="0" stopColor="#ffffff" stopOpacity=".10" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>
          <ellipse className="halo" cx="500" cy="170" rx="520" ry="160" />
          <circle className="rimglow" cx="500" cy="900" r="740" />
          <circle cx="500" cy="900" r="740" fill="#0C0C0E" />
          <circle className="rim" cx="500" cy="900" r="740" />
          <path className="link" d="M65.0 301.3 Q282.5 291.3 500 330" id="lk0" />
          <path className="link" d="M271.3 196.2 Q385.7 186.2 500 330" id="lk1" />
          <path className="link" d="M728.7 196.2 Q614.3 186.2 500 330" id="lk2" />
          <path className="link" d="M935.0 301.3 Q717.5 291.3 500 330" id="lk3" />
          <path className="link" d="M500.0 160.0 Q500.0 150.0 500 330" id="lk4" />
          <circle className="pulse2" r="3" style={{ "--d": "0.00s" } as CSSProperties}>
            <animateMotion dur="3.2s" begin="0.00s" repeatCount="indefinite">
              <mpath href="#lk0" />
            </animateMotion>
          </circle>
          <circle className="pulse2" r="3" style={{ "--d": "0.55s" } as CSSProperties}>
            <animateMotion dur="3.2s" begin="0.55s" repeatCount="indefinite">
              <mpath href="#lk1" />
            </animateMotion>
          </circle>
          <circle className="pulse2" r="3" style={{ "--d": "1.10s" } as CSSProperties}>
            <animateMotion dur="3.2s" begin="1.10s" repeatCount="indefinite">
              <mpath href="#lk2" />
            </animateMotion>
          </circle>
          <circle className="pulse2" r="3" style={{ "--d": "1.65s" } as CSSProperties}>
            <animateMotion dur="3.2s" begin="1.65s" repeatCount="indefinite">
              <mpath href="#lk3" />
            </animateMotion>
          </circle>
          <circle className="pulse2" r="3" style={{ "--d": "2.20s" } as CSSProperties}>
            <animateMotion dur="3.2s" begin="2.20s" repeatCount="indefinite">
              <mpath href="#lk4" />
            </animateMotion>
          </circle>
        </svg>
        {" "}
        <span className="nd" style={{ left: "6.50%", top: "60.27%" }}>
          <i style={{ "--c": "#5B6CFF" } as CSSProperties}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" />
            </svg>
          </i>
          <span>CRM</span>
        </span>
        <span className="nd" style={{ left: "27.13%", top: "39.24%" }}>
          <i style={{ "--c": "#1592A8" } as CSSProperties}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
            </svg>
          </i>
          <span>Books</span>
        </span>
        <span className="nd" style={{ left: "72.87%", top: "39.24%" }}>
          <i style={{ "--c": "#1DB97A" } as CSSProperties}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </svg>
          </i>
          <span>HRMS</span>
        </span>
        <span className="nd" style={{ left: "93.50%", top: "60.27%" }}>
          <i style={{ "--c": "#25D366" } as CSSProperties}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16v10H9l-5 4z" />
            </svg>
          </i>
          <span>Mesh</span>
        </span>
        <span className="nd" style={{ left: "50.00%", top: "32.00%" }}>
          <i style={{ "--c": "#8B6CFF" } as CSSProperties}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 5.9 5.9l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
            </svg>
          </i>
          <span>Calling Copilot</span>
        </span>
        {" "}
        <div className="core" style={{ "--ty": "66.0%" } as CSSProperties}>
          <span className="orb">
            <svg viewBox="0 0 32 18" aria-hidden="true">
              <path d="M3 15h26" stroke="#FF6B5E" strokeWidth="2" strokeLinecap="round" />
              <path d="M8 15a8 8 0 0 1 16 0" fill="#FFB4A8" />
              <path d="M16 15 L26.6 12.2" stroke="#FF6B5E" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M16 15 L24.4 7.9" stroke="#FF6B5E" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M16 15 L20.6 5.0" stroke="#FF6B5E" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M16 15 L16.0 4.0" stroke="#FF6B5E" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M16 15 L11.4 5.0" stroke="#FF6B5E" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M16 15 L7.6 7.9" stroke="#FF6B5E" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M16 15 L5.4 12.2" stroke="#FF6B5E" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <b>Spring</b>
          <small>the brain that never sleeps</small>
        </div>
      </div>
      <div className="uc-copy">
        <p data-r="">
          {"Every product shares "}
          <b>one record</b>
          {", so hof/one works as "}
          <b>one ERP</b>
          . Spring runs it, even while you sleep.
        </p>
      </div>
      <div className="night" data-r="">
        <div className="night-in" id="night">
          <div>
            <span className="moon">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />
              </svg>
            </span>
            <div>
              <b>While you slept</b>
              <small>Spring, last night</small>
            </div>
          </div>
          <div>
            <strong data-n="14">0</strong>
            <small>Follow-ups sent</small>
          </div>
          <div>
            <strong data-n="6">0</strong>
            <small>Leads qualified</small>
          </div>
          <div>
            <strong data-n="3">0</strong>
            <small>Meetings booked</small>
          </div>
          <div>
            <strong data-n="2">0</strong>
            <small>Deals opened</small>
          </div>
        </div>
      </div>
    </section>
  );
}
