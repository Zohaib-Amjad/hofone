import type { CSSProperties } from "react";

/** CRM features: sticky nav (Attio-style) with prototype panels */
export default function CrmFeatures() {
  return (
    <section className="feat" id="crm-features" style={{ "--n": "6" } as CSSProperties} aria-label="What you can do in hof/one CRM">
      <div className="fs">
        <div className="fl">
          <span className="ag-eb" data-r="">
            <i />
            hof/one CRM
          </span>
          {" "}
          <h2 data-r="">Everything your sales team runs on.</h2>
          <ul className="fn" id="fn">
            <span className="fbar" aria-hidden="true" />
            <li className="on">
              <button type="button">Build custom objects and properties</button>
              <p>Model the records your business actually has, with the fields you need.</p>
            </li>
            <li>
              <button type="button">Build pipelines</button>
              <p>Move deals through stages that match how you really sell.</p>
            </li>
            <li>
              <button type="button">Convert leads into customers</button>
              <p>One click turns a qualified lead into a customer, a deal and a next step.</p>
            </li>
            <li>
              <button type="button">Record sales and commissions</button>
              <p>Every sale recorded and every commission calculated. No spreadsheets.</p>
            </li>
            <li>
              <button type="button">Build intelligent workflows</button>
              <p>Say what should happen next. Spring does the busywork.</p>
            </li>
            <li>
              <button type="button">Never lose a deal</button>
              <p>Spring watches every deal and acts before one goes quiet.</p>
            </li>
          </ul>
        </div>
        <div className="fv">
          <div className="fp on">
            <h3 className="mt">Build custom objects and properties</h3>
            <span className="md2">
              Model the records your business actually has, with the fields you need.
            </span>
            <div className="fc">
              <div className="fh">
                {"Settings › Objects › "}
                <b>Units</b>
                <span className="r">
                  <span className="btn2">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    New object
                  </span>
                </span>
              </div>
              <div className="fb">
                <div className="ob">
                  <div className="ol">
                    <h6>OBJECTS</h6>
                    <div>
                      <span className="sq" style={{ "--c": "#1592A8" } as CSSProperties} />
                      Leads
                    </div>
                    <div>
                      <span className="sq" style={{ "--c": "#E0335A" } as CSSProperties} />
                      Deals
                    </div>
                    <div>
                      <span className="sq" style={{ "--c": "#1DB97A" } as CSSProperties} />
                      Customers
                    </div>
                    <div className="on">
                      <span className="sq" style={{ "--c": "#6E5BFF" } as CSSProperties} />
                      Units
                      <em>Custom</em>
                    </div>
                    <div>
                      <span className="sq" style={{ "--c": "#F5A524" } as CSSProperties} />
                      Projects
                      <em>Custom</em>
                    </div>
                    <div>
                      <span className="sq" style={{ "--c": "#0E0E12" } as CSSProperties} />
                      Site visits
                      <em>Custom</em>
                    </div>
                  </div>
                  <div className="orc">
                    <div className="rh a1">
                      <span className="ic" />
                      <div>
                        <b>Unit 4B · Pearl Heights</b>
                        <small>Units · created by Mike</small>
                      </div>
                    </div>
                    <div className="pr a1" style={{ "--d": ".1" } as CSSProperties}>
                      <span>
                        <span className="ty">≡</span>
                        Type
                      </span>
                      <span>
                        <span className="chipc g-blue">3-bed apartment</span>
                      </span>
                    </div>
                    <div className="pr a1" style={{ "--d": ".2" } as CSSProperties}>
                      <span>
                        <span className="ty">#</span>
                        Price
                      </span>
                      <b style={{ fontWeight: "500" }}>$120,000</b>
                    </div>
                    <div className="pr a1" style={{ "--d": ".3" } as CSSProperties}>
                      <span>
                        <span className="ty">◉</span>
                        Status
                      </span>
                      <span>
                        <span className="chipc g-ok">Available</span>
                      </span>
                    </div>
                    <div className="pr a1" style={{ "--d": ".4" } as CSSProperties}>
                      <span>
                        <span className="ty">▦</span>
                        Handover
                      </span>
                      <span>Feb 2027</span>
                    </div>
                    <div className="pr a1" style={{ "--d": ".5" } as CSSProperties}>
                      <span>
                        <span className="ty">↗</span>
                        Project
                      </span>
                      <span>
                        <span className="chipc g-cust">Pearl Heights</span>
                      </span>
                    </div>
                    <div className="pr a1" style={{ "--d": ".6" } as CSSProperties}>
                      <span>
                        <span className="ty">@</span>
                        Owner
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span className="avs" style={{ "--c": "#111", width: "20px", height: "20px", fontSize: "10px" } as CSSProperties}>
                          M
                        </span>
                        Mike
                      </span>
                    </div>
                    <div className="pr newp">
                      <span>
                        <span className="ty">≡</span>
                        Facing
                      </span>
                      <span>
                        <span className="chipc g-warn">Park view</span>
                      </span>
                    </div>
                    {" "}
                    <span className="addp">
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      Add property
                    </span>
                    {" "}
                    <div className="pop">
                      <div>Aa Text</div>
                      <div># Number</div>
                      <div>₨ Currency</div>
                      <div className="hl">≡ Select</div>
                      <div>▦ Date</div>
                      <div>↗ Relation</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fp">
            <h3 className="mt">Build pipelines</h3>
            <span className="md2">Move deals through stages that match how you really sell.</span>
            <div className="fc">
              <div className="fh">
                {"Deals › "}
                <b>Pearl Heights sales</b>
                <span className="r">
                  <span className="btn2">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 5h16l-6 7.5V19l-4-2v-4.5z" />
                    </svg>
                    Filter
                  </span>
                  <span className="btn2 k">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    Deal
                  </span>
                </span>
              </div>
              <div className="fb">
                <div className="kb">
                  <div className="col">
                    <h6>
                      <i style={{ "--c": "#9a9aa2" } as CSSProperties} />
                      New
                      <em>3</em>
                    </h6>
                    <div className="dc">
                      <b>Hannah Cole</b>
                      <small>
                        $65K
                        <span className="avs" style={{ "--c": "#2E9E5E" } as CSSProperties}>H</span>
                      </small>
                    </div>
                    <div className="dc">
                      <b>Frank Sullivan</b>
                      <small>
                        $90K
                        <span className="avs" style={{ "--c": "#1592A8" } as CSSProperties}>F</span>
                      </small>
                    </div>
                    <div className="dc">
                      <b>Natalie Ford</b>
                      <small>
                        $42K
                        <span className="avs" style={{ "--c": "#1DB97A" } as CSSProperties}>N</span>
                      </small>
                    </div>
                  </div>
                  <div className="col">
                    <h6>
                      <i style={{ "--c": "#3B6CFF" } as CSSProperties} />
                      Qualified
                      <em>2</em>
                    </h6>
                    <div className="dc">
                      <b>Emily Carter</b>
                      <small>
                        $110K
                        <span className="avs" style={{ "--c": "#E0335A" } as CSSProperties}>E</span>
                      </small>
                    </div>
                    <div className="dc">
                      <b>Tyler Reed</b>
                      <small>
                        $78K
                        <span className="avs" style={{ "--c": "#2E9E5E" } as CSSProperties}>T</span>
                      </small>
                    </div>
                  </div>
                  <div className="col">
                    <h6>
                      <i style={{ "--c": "#F5A524" } as CSSProperties} />
                      Site visit
                      <em>2</em>
                    </h6>
                    <div className="dc">
                      <b>Megan Brooks</b>
                      <small>
                        $140K
                        <span className="avs" style={{ "--c": "#D02D55" } as CSSProperties}>M</span>
                      </small>
                    </div>
                    <div className="dc">
                      <b>Sarah Mills</b>
                      <small>
                        $51K
                        <span className="avs" style={{ "--c": "#6E5BFF" } as CSSProperties}>S</span>
                      </small>
                    </div>
                  </div>
                  <div className="col" style={{ position: "relative" }}>
                    <h6>
                      <i style={{ "--c": "#6E5BFF" } as CSSProperties} />
                      Proposal
                      <em>1</em>
                    </h6>
                    <div className="dc mvc">
                      <b>Jason Miller</b>
                      <small>
                        $120K
                        <span className="avs" style={{ "--c": "#1592A8" } as CSSProperties}>J</span>
                      </small>
                    </div>
                  </div>
                  <div className="col">
                    <h6>
                      <i style={{ "--c": "#1DB97A" } as CSSProperties} />
                      Won
                      <em>2</em>
                    </h6>
                    <div className="dc">
                      <b>Adam Ross</b>
                      <small>
                        $120K
                        <span className="avs" style={{ "--c": "#FF8A65" } as CSSProperties}>A</span>
                      </small>
                    </div>
                    <div className="dc">
                      <b>Maria Lopez</b>
                      <small>
                        $84K
                        <span className="avs" style={{ "--c": "#B388FF" } as CSSProperties}>M</span>
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fp">
            <h3 className="mt">Convert leads into customers</h3>
            <span className="md2">
              One click turns a qualified lead into a customer, a deal and a next step.
            </span>
            <div className="fc">
              <div className="fh">
                {"Leads › "}
                <b>Jason Miller</b>
                <span className="r">
                  <span className="chipc g-ok">Good fit</span>
                </span>
              </div>
              <div className="fb">
                <div className="cv">
                  <div className="lc">
                    <div className="tp">
                      <span className="avs" style={{ "--c": "#1592A8" } as CSSProperties}>J</span>
                      <div>
                        <b>Jason Miller</b>
                        <small>Senior Software Engineer</small>
                      </div>
                    </div>
                    <dl>
                      <dt>Source</dt>
                      <dd>WhatsApp · Mesh</dd>
                      <dt>Interest</dt>
                      <dd>Starter plan, 12 seats</dd>
                      <dt>Owner</dt>
                      <dd>Mike</dd>
                      <dt>Spring score</dt>
                      <dd className="score">
                        <i />
                        92
                      </dd>
                    </dl>
                    {" "}
                    <span className="btn2 k cvb">Convert to customer</span>
                  </div>
                  <div className="arr">
                    <svg viewBox="0 0 46 20">
                      <path d="M2 10h38M34 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="out">
                    <div className="oc" style={{ "--d": "0" } as CSSProperties}>
                      <span className="ic2" style={{ "--c": "#1DB97A" } as CSSProperties}>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="8" r="3.5" />
                          <path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" />
                        </svg>
                      </span>
                      <div>
                        <b>Customer created</b>
                        <small>Jason Miller · Acct 1042</small>
                      </div>
                      <span className="chipc g-ok">New</span>
                    </div>
                    <div className="oc" style={{ "--d": ".5" } as CSSProperties}>
                      <span className="ic2" style={{ "--c": "#6E5BFF" } as CSSProperties}>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 12l4-4 4 2 4-2 4 4-4 4-4-2-4 2z" />
                        </svg>
                      </span>
                      <div>
                        <b>Deal opened</b>
                        <small>Starter plan · $4,500</small>
                      </div>
                      <span className="chipc g-cust">Proposal</span>
                    </div>
                    <div className="oc" style={{ "--d": "1" } as CSSProperties}>
                      <span className="ic2" style={{ "--c": "#0E0E12" } as CSSProperties}>
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="4" y="4" width="16" height="16" rx="3" />
                          <path d="m8.5 12 2.5 2.5 4.5-5" />
                        </svg>
                      </span>
                      <div>
                        <b>Task for Mike</b>
                        <small>Onboarding call · Mon 10:00</small>
                      </div>
                      <span className="chipc g-blue">Assigned</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fp">
            <h3 className="mt">Record sales and commissions</h3>
            <span className="md2">Every sale recorded and every commission calculated. No spreadsheets.</span>
            <div className="fc">
              <div className="fh">
                {"Sales › "}
                <b>Commissions · November</b>
                <span className="r">
                  <span className="btn2">Export</span>
                </span>
              </div>
              <div className="fb">
                <div className="cm">
                  <div className="st3">
                    <div className="a1">
                      <small>SALES CLOSED</small>
                      <b>$384,000</b>
                    </div>
                    <div className="a1" style={{ "--d": ".1" } as CSSProperties}>
                      <small>COMMISSION EARNED</small>
                      <b>$19,200</b>
                    </div>
                    <div className="a1" style={{ "--d": ".2" } as CSSProperties}>
                      <small>PAID OUT</small>
                      <b>$12,000</b>
                    </div>
                  </div>
                  <div className="tbl">
                    <div className="tr4 hd">
                      <span>Deal</span>
                      <span>Rep</span>
                      <span>Amount</span>
                      <span>Commission</span>
                      <span>Status</span>
                    </div>
                    <div className="tr4 a1" style={{ "--d": "0.2" } as CSSProperties}>
                      <span>Pearl Heights · 4B</span>
                      <span className="rep">
                        <span className="avs" style={{ "--c": "#111" } as CSSProperties}>M</span>
                        Mike
                      </span>
                      <b>$120,000</b>
                      <b>$6,000</b>
                      <span>
                        <span className="chipc g-ok">Paid</span>
                      </span>
                    </div>
                    <div className="tr4 a1" style={{ "--d": "0.3" } as CSSProperties}>
                      <span>Adam Ross · 2A</span>
                      <span className="rep">
                        <span className="avs" style={{ "--c": "#E0335A" } as CSSProperties}>S</span>
                        Sara
                      </span>
                      <b>$84,000</b>
                      <b>$4,200</b>
                      <span>
                        <span className="chipc g-blue">Approved</span>
                      </span>
                    </div>
                    <div className="tr4 a1" style={{ "--d": "0.4" } as CSSProperties}>
                      <span>Jason Miller</span>
                      <span className="rep">
                        <span className="avs" style={{ "--c": "#111" } as CSSProperties}>M</span>
                        Mike
                      </span>
                      <b>$4,500</b>
                      <b>$225</b>
                      <span>
                        <span className="chipc g-warn">Pending</span>
                      </span>
                    </div>
                    <div className="tr4 a1" style={{ "--d": "0.5" } as CSSProperties}>
                      <span>Maria Lopez · 7C</span>
                      <span className="rep">
                        <span className="avs" style={{ "--c": "#1592A8" } as CSSProperties}>B</span>
                        Ben
                      </span>
                      <b>$62,000</b>
                      <b>$3,100</b>
                      <span>
                        <span className="chipc g-ok">Paid</span>
                      </span>
                    </div>
                  </div>
                  <div className="reps">
                    <div className="rp">
                      <span>Mike</span>
                      <i style={{ "--w": "78%" } as CSSProperties} />
                      <b>$6,225</b>
                    </div>
                    <div className="rp">
                      <span>Sara</span>
                      <i style={{ "--w": "56%" } as CSSProperties} />
                      <b>$4,200</b>
                    </div>
                    <div className="rp">
                      <span>Ben</span>
                      <i style={{ "--w": "38%" } as CSSProperties} />
                      <b>$3,100</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fp">
            <h3 className="mt">Build intelligent workflows</h3>
            <span className="md2">Say what should happen next. Spring does the busywork.</span>
            <div className="fc">
              <div className="fh">
                {"Workflows › "}
                <b>Proposal stage</b>
                <span className="r">
                  <span className="chipc g-ok">● Live</span>
                </span>
              </div>
              <div className="fb">
                <div className="wfb">
                  <svg className="ln" viewBox="0 0 700 460" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M350 78V128" />
                    <path d="M350 184V232" />
                    <path d="M350 288C350 320 200 310 200 346" />
                    <path d="M350 288C350 320 500 310 500 346" />
                  </svg>
                  {" "}
                  <div className="wn st" style={{ left: "50%", top: "24px", "--d": "0" } as CSSProperties}>
                    <span className="ic2" style={{ "--c": "#0E0E12" } as CSSProperties}>
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
                      </svg>
                    </span>
                    <div>
                      <small>TRIGGER</small>
                      <b>Deal moves to Proposal</b>
                    </div>
                  </div>
                  <div className="wn st" style={{ left: "50%", top: "130px", "--d": ".6" } as CSSProperties}>
                    <span className="ic2" style={{ "--c": "#FFF1EC" } as CSSProperties}>
                      <svg viewBox="0 0 32 18" width="18" height="11" aria-hidden="true">
                        <path d="M3 15h26" stroke="#E5484D" strokeWidth="2" strokeLinecap="round" />
                        <path d="M8 15a8 8 0 0 1 16 0" fill="#FFB4A8" />
                        <path d="M16 15 L26.6 12.2" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                        <path d="M16 15 L24.4 7.9" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                        <path d="M16 15 L20.6 5.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                        <path d="M16 15 L16.0 4.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                        <path d="M16 15 L11.4 5.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                        <path d="M16 15 L7.6 7.9" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                        <path d="M16 15 L5.4 12.2" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                    <div>
                      <small>SPRING</small>
                      <b>Draft quote from call notes</b>
                    </div>
                  </div>
                  <div className="wn st" style={{ left: "50%", top: "234px", "--d": "1.2" } as CSSProperties}>
                    <span className="ic2" style={{ "--c": "#F5A524" } as CSSProperties}>
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 4v6a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v2M18 4v4" />
                      </svg>
                    </span>
                    <div>
                      <small>CONDITION</small>
                      <b>Value over $100K?</b>
                    </div>
                  </div>
                  <div className="wn st" style={{ left: "29%", top: "348px", width: "210px", "--d": "1.8" } as CSSProperties}>
                    <span className="ic2" style={{ "--c": "#6E5BFF" } as CSSProperties}>
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" />
                      </svg>
                    </span>
                    <div>
                      <small>IF YES</small>
                      <b>Manager approves</b>
                    </div>
                  </div>
                  <div className="wn st" style={{ left: "71%", top: "348px", width: "210px", "--d": "1.8" } as CSSProperties}>
                    <span className="ic2" style={{ "--c": "#25D366" } as CSSProperties}>
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 19l1.2-3.5A7.5 7.5 0 1 1 9 18.2z" />
                      </svg>
                    </span>
                    <div>
                      <small>IF NO</small>
                      <b>Send quote on WhatsApp</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="fp">
            <h3 className="mt">Never lose a deal</h3>
            <span className="md2">Spring watches every deal and acts before one goes quiet.</span>
            <div className="fc">
              <div className="fh">
                <svg viewBox="0 0 32 18" width="18" height="11" aria-hidden="true">
                  <path d="M3 15h26" stroke="#E5484D" strokeWidth="2" strokeLinecap="round" />
                  <path d="M8 15a8 8 0 0 1 16 0" fill="#FFB4A8" />
                  <path d="M16 15 L26.6 12.2" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M16 15 L24.4 7.9" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M16 15 L20.6 5.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M16 15 L16.0 4.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M16 15 L11.4 5.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M16 15 L7.6 7.9" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M16 15 L5.4 12.2" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <b>Spring</b>
                {" › Deal watch"}
                <span className="r">
                  <span className="chipc g-blue">42 open deals</span>
                </span>
              </div>
              <div className="fb">
                <div className="nl">
                  <div className="sum a1">
                    <svg viewBox="0 0 32 18" width="18" height="11" aria-hidden="true">
                      <path d="M3 15h26" stroke="#E5484D" strokeWidth="2" strokeLinecap="round" />
                      <path d="M8 15a8 8 0 0 1 16 0" fill="#FFB4A8" />
                      <path d="M16 15 L26.6 12.2" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M16 15 L24.4 7.9" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M16 15 L20.6 5.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M16 15 L16.0 4.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M16 15 L11.4 5.0" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M16 15 L7.6 7.9" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M16 15 L5.4 12.2" stroke="#E5484D" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                    <div>
                      <b>3 deals need attention.</b>
                      {" I’ve already acted on them. Nothing has slipped this week."}
                    </div>
                  </div>
                  <div className="al a1" style={{ "--d": "0.1" } as CSSProperties}>
                    <span className="avs" style={{ "--c": "#E0335A" } as CSSProperties}>E</span>
                    <div>
                      <b>Emily Carter · $110K</b>
                      <small>No reply in 6 days</small>
                    </div>
                    <span className="chipc g-risk">At risk</span>
                    <div className="act" style={{ "--d": "0.1" } as CSSProperties}>
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      Follow-up sent on WhatsApp in Mike’s voice
                    </div>
                  </div>
                  <div className="al a1" style={{ "--d": "0.3" } as CSSProperties}>
                    <span className="avs" style={{ "--c": "#D02D55" } as CSSProperties}>M</span>
                    <div>
                      <b>Megan Brooks · $140K</b>
                      <small>Mentioned a competitor on the call</small>
                    </div>
                    <span className="chipc g-warn">Watch</span>
                    <div className="act" style={{ "--d": "0.3" } as CSSProperties}>
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      Site visit booked for Thursday, 3:00
                    </div>
                  </div>
                  <div className="al a1" style={{ "--d": "0.5" } as CSSProperties}>
                    <span className="avs" style={{ "--c": "#2E9E5E" } as CSSProperties}>T</span>
                    <div>
                      <b>Tyler Reed · $78K</b>
                      <small>Opened the quote 4 times today</small>
                    </div>
                    <span className="chipc g-ok">Hot</span>
                    <div className="act" style={{ "--d": "0.5" } as CSSProperties}>
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                      Mike nudged to call now
                    </div>
                  </div>
                  <div className="hm a1" style={{ "--d": ".6" } as CSSProperties}>
                    Pipeline health
                    <i />
                    <b style={{ color: "#111" }}>Good</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
