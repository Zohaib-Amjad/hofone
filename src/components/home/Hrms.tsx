import type { CSSProperties } from "react";

/** HRMS introduction */
export default function Hrms() {
  return (
    <section className="hr c" id="hrms" aria-label="Horizon HRMS">
      <div className="hr-head">
        <span className="ag-eb" data-r="">
          <i style={{ "--a": "#F59E0B" } as CSSProperties} />
          Horizon HRMS
        </span>
        {" "}
        <h2 data-r="">People operations, quietly handled.</h2>
        <p className="sub" data-r="">Leave, timesheets, food and commute. Ready for payroll.</p>
      </div>
      <div className="hrg">
        <div className="hc" data-r="">
          <div className="hv">
            <div className="hvh">
              {"Leave balance "}
              <small>Sara Allen · 2026</small>
            </div>
            <div className="lb" style={{ "--c": "#111" } as CSSProperties}>
              <span>Annual leave</span>
              <i style={{ "--w": "70%" } as CSSProperties} />
              <b>14 of 20</b>
            </div>
            <div className="lb" style={{ "--c": "#8B6CFF" } as CSSProperties}>
              <span>Sick leave</span>
              <i style={{ "--w": "30%" } as CSSProperties} />
              <b>3 of 10</b>
            </div>
            <div className="lb" style={{ "--c": "#1DB97A" } as CSSProperties}>
              <span>Work from home</span>
              <i style={{ "--w": "50%" } as CSSProperties} />
              <b>6 of 12</b>
            </div>
            <div className="req">
              <span className="avs" style={{ "--c": "#E0335A" } as CSSProperties}>S</span>
              <div>
                <b>Annual leave · 2 days</b>
                <small>12–13 Dec · cover: Ben</small>
              </div>
              <span className="swap">
                <span className="chipc g-warn s1">Pending</span>
                <span className="chipc g-ok s2">Approved</span>
              </span>
            </div>
          </div>
          <div>
            <h3>Leave management</h3>
            <p>Requests, approvals and balances, without the back-and-forth.</p>
          </div>
        </div>
        <div className="hc" data-r="">
          <div className="hv">
            <div className="hvh">
              {"Timesheet "}
              <small>Week 48 · Mike</small>
            </div>
            <div className="tsb">
              <div>
                <b>8h 10m</b>
                <span style={{ "--h": "82%", "--d": "0" } as CSSProperties} />
                Mon
              </div>
              <div>
                <b>7h 45m</b>
                <span style={{ "--h": "76%", "--d": ".08" } as CSSProperties} />
                Tue
              </div>
              <div>
                <b>8h 30m</b>
                <span style={{ "--h": "88%", "--d": ".16" } as CSSProperties} />
                Wed
              </div>
              <div>
                <b>8h 02m</b>
                <span style={{ "--h": "80%", "--d": ".24" } as CSSProperties} />
                Thu
              </div>
              <div>
                <b>7h 45m</b>
                <span style={{ "--h": "76%", "--d": ".32" } as CSSProperties} />
                Fri
              </div>
            </div>
            <div className="tsf">
              <div>
                <small style={{ color: "#8a8a92" }}>This week</small>
                <br />
                <strong>40h 12m</strong>
              </div>
              <span className="chipc g-ok">Ready for payroll</span>
            </div>
          </div>
          <div>
            <h3>Timesheets</h3>
            <p>Hours logged against projects and clients, totalled for you every Friday.</p>
          </div>
        </div>
        <div className="hc" data-r="">
          <div className="hv">
            <div className="hvh">
              {"Food and commute "}
              <small>November</small>
            </div>
            <div className="cl2">
              <span className="ic3" style={{ "--bg": "#FFF4DE", "--fg": "#9a6400" } as CSSProperties}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 3v8a3 3 0 0 0 6 0V3M8 3v18M17 3c-2 2-2.5 4.5-2.5 7H19V3zM19 10v11" />
                </svg>
              </span>
              <div>
                <b>Lunch allowance</b>
                <small>22 working days</small>
              </div>
              <em>$330</em>
              <span className="chipc g-ok">Approved</span>
            </div>
            <div className="cl2">
              <span className="ic3" style={{ "--bg": "#E9EEFF", "--fg": "#3045C8" } as CSSProperties}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3" />
                  <path d="M7 8h5" />
                </svg>
              </span>
              <div>
                <b>Fuel</b>
                <small>Receipt attached</small>
              </div>
              <em>$64</em>
              <span className="chipc g-warn">Pending</span>
            </div>
            <div className="cl2" style={{ border: "0" }}>
              <span className="ic3" style={{ "--bg": "#E6F8EE", "--fg": "#127a43" } as CSSProperties}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 19v2M17 19v2" />
                  <circle cx="7.5" cy="13.5" r="1" />
                  <circle cx="16.5" cy="13.5" r="1" />
                </svg>
              </span>
              <div>
                <b>Ride to client site</b>
                <small>Pearl Heights visit</small>
              </div>
              <em>$38</em>
              <span className="chipc g-ok">Approved</span>
            </div>
            <div className="tsf">
              <small style={{ color: "#6b6b73" }}>Paid with November salary</small>
              <strong style={{ fontSize: "15px" }}>$432</strong>
            </div>
          </div>
          <div>
            <h3>Food and commute</h3>
            <p>Allowances and claims submitted in seconds and paid with salary.</p>
          </div>
        </div>
        <div className="hc" data-r="">
          <div className="hv">
            <div className="hvh">
              {"Attendance "}
              <small>November · Mike</small>
            </div>
            <div className="cal">
              <span className="h">M</span>
              <span className="h">T</span>
              <span className="h">W</span>
              <span className="h">T</span>
              <span className="h">F</span>
              <span className="h">S</span>
              <span className="h">S</span>
              <span style={{ "--c": "#1DB97A", "--i": "0" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "1" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "2" } as CSSProperties} />
              <span style={{ "--c": "#F5A524", "--i": "3" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "4" } as CSSProperties} />
              <span style={{ "--c": "#8B6CFF", "--i": "5" } as CSSProperties} />
              <span style={{ "--c": "#EFEFF2", "--i": "6" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "7" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "8" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "9" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "10" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "11" } as CSSProperties} />
              <span style={{ "--c": "#EFEFF2", "--i": "12" } as CSSProperties} />
              <span style={{ "--c": "#EFEFF2", "--i": "13" } as CSSProperties} />
              <span style={{ "--c": "#8B6CFF", "--i": "14" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "15" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "16" } as CSSProperties} />
              <span style={{ "--c": "#F5A524", "--i": "17" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "18" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "19" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "20" } as CSSProperties} />
              <span style={{ "--c": "#EFEFF2", "--i": "21" } as CSSProperties} />
              <span style={{ "--c": "#EFEFF2", "--i": "22" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "23" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "24" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "25" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "26" } as CSSProperties} />
              <span style={{ "--c": "#1DB97A", "--i": "27" } as CSSProperties} />
            </div>
            <div className="lg2">
              <span>
                <i style={{ "--c": "#1DB97A" } as CSSProperties} />
                On time
              </span>
              <span>
                <i style={{ "--c": "#F5A524" } as CSSProperties} />
                Late
              </span>
              <span>
                <i style={{ "--c": "#8B6CFF" } as CSSProperties} />
                Leave
              </span>
            </div>
            <div className="ontime">
              <span>On time this month</span>
              <strong>96%</strong>
            </div>
          </div>
          <div>
            <h3>Attendance and time clock</h3>
            <p>Clock in from anywhere. Attendance records itself, and so does overtime.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
