import type { CSSProperties } from "react";

/** CRM: agentic sales, Attio-style intro with floating app windows */
export default function Agentic() {
  return (
    <section className="agentic c" id="crm" aria-label="hof/one CRM">
      <div className="ag-head">
        <span className="ag-eb" data-r="">
          <i />
          hof/one CRM
        </span>
        {" "}
        <h2 data-r="">Welcome to agentic sales.</h2>
        <p className="sub" data-r="">
          hof/one CRM is the platform that builds pipeline, advances deals and closes sales around the clock.
        </p>
        {" "}
        <a className="pill k" data-r="" href="#demo">Talk to sales</a>
      </div>
      <div className="ag-stage" id="agStage" aria-hidden="true">
        <div className="ag-canvas">
          <div className="win wf" data-p=".10">
            <div className="tb">
              <i />
              <i />
              <i />
              <span>Workflows · New lead</span>
              <em className="live2">Live</em>
            </div>
            <div className="flow">
              <span className="dot" />
              {" "}
              <div className="node" style={{ "--c": "#25D366" } as CSSProperties}>
                <i>
                  <svg className="ico" viewBox="0 0 24 24">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </i>
                <div>
                  New enquiry on Mesh
                  <small>Trigger · WhatsApp</small>
                </div>
              </div>
              <div className="node" style={{ "--c": "#fff", "--b": "1" } as CSSProperties}>
                <i style={{ border: "1px solid #EDEDF0" }}>
                  <svg className="sp" viewBox="0 0 32 18" aria-hidden="true">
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
                </i>
                <div>
                  Spring qualifies
                  <small>Good fit · budget confirmed</small>
                </div>
              </div>
              <div className="node" style={{ "--c": "#0E0E12" } as CSSProperties}>
                <i>
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 5.9 5.9l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
                  </svg>
                </i>
                <div>
                  Call Next Lead
                  <small>Owner: Mike · in 5 min</small>
                </div>
              </div>
            </div>
          </div>
          <div className="win wm" data-p=".04">
            <div className="tb">
              <i />
              <i />
              <i />
            </div>
            <div className="bd">
              <div className="mn">
                <div className="top2">
                  <span className="sprg">
                    <svg className="sp" viewBox="0 0 32 18" aria-hidden="true">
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
                    Spring
                  </span>
                  <span style={{ color: "#8a8a92", fontSize: "11.5px" }}>AI agent in Sales | CRM</span>
                  <div className="r">
                    <span className="clk">
                      <svg className="ico" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="8.5" />
                        <path d="M12 7.5V12l3 2" />
                      </svg>
                    </span>
                    <span className="bel">
                      <svg className="ico" viewBox="0 0 24 24">
                        <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" />
                      </svg>
                      <b>5</b>
                    </span>
                    <span className="me2">
                      <i>M</i>
                      Mike ⌄
                    </span>
                  </div>
                </div>
                <div className="pg">
                  <div className="ask">
                    <div className="t">
                      <span className="bx">
                        <svg className="sp" viewBox="0 0 32 18" aria-hidden="true">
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
                      <span>
                        <b id="agType" />
                        <span id="agPh">
                          Ask Spring what’s wrong and what can be improved in your business.
                        </span>
                      </span>
                    </div>
                    <div className="ft">
                      <span>
                        <svg className="ico" viewBox="0 0 24 24">
                          <path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7" />
                        </svg>
                      </span>
                      <span>
                        <svg className="ico" viewBox="0 0 24 24">
                          <rect x="9" y="3" width="6" height="11" rx="3" />
                          <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                        </svg>
                      </span>
                      <span>
                        <svg className="ico" viewBox="0 0 24 24">
                          <path d="M12 19V5M6 11l6-6 6 6" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <div className="spa" id="agSpa">
                    <span className="who">
                      <svg className="sp" viewBox="0 0 32 18" aria-hidden="true">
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
                      <small>ranked by fit and intent</small>
                    </span>
                    <p>
                      Call these three first. Jason is ready to buy and asked for a call back this morning.
                    </p>
                  </div>
                  <div className="md">
                    <div className="tabs2">
                      <span className="on">
                        To Contact
                        <em>8</em>
                      </span>
                      <span>
                        Follow-ups
                        <em>42</em>
                      </span>
                      <span>
                        Contacted
                        <em>206</em>
                      </span>
                    </div>
                    {" "}
                    <div className="lr2">
                      <span className="n">1</span>
                      <span className="av2" style={{ "--c": "#1592A8" } as CSSProperties}>J</span>
                      <span className="nm">
                        <b>Jason Miller</b>
                        <small>
                          <span style={{ color: "#111" }}>Good fit</span>
                          {" · Senior Software Engineer"}
                        </small>
                      </span>
                      <span className="ac">
                        <span>
                          <svg className="sp" viewBox="0 0 32 18" aria-hidden="true">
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
                        <span>
                          <svg className="ico" viewBox="0 0 24 24">
                            <path d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 5.9 5.9l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
                          </svg>
                        </span>
                      </span>
                    </div>
                    <div className="lr2">
                      <span className="n">2</span>
                      <span className="av2" style={{ "--c": "#E0335A" } as CSSProperties}>E</span>
                      <span className="nm">
                        <b>Emily Carter</b>
                      </span>
                      <span className="ac">
                        <span>
                          <svg className="sp" viewBox="0 0 32 18" aria-hidden="true">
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
                        <span>
                          <svg className="ico" viewBox="0 0 24 24">
                            <path d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 5.9 5.9l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
                          </svg>
                        </span>
                      </span>
                    </div>
                    <div className="lr2">
                      <span className="n">3</span>
                      <span className="av2" style={{ "--c": "#D02D55" } as CSSProperties}>M</span>
                      <span className="nm">
                        <b>Megan Brooks</b>
                      </span>
                      <span className="ac">
                        <span>
                          <svg className="sp" viewBox="0 0 32 18" aria-hidden="true">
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
                        <span>
                          <svg className="ico" viewBox="0 0 24 24">
                            <path d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 5.9 5.9l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
                          </svg>
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="acts" id="agActs">
                    <div className="cnl" id="agCnl">
                      <i>
                        <svg className="ico" viewBox="0 0 24 24">
                          <path d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 5.9 5.9l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
                        </svg>
                      </i>
                      <div>
                        <b>Call Next Lead</b>
                        <small>Jason Miller</small>
                      </div>
                      <span style={{ color: "#8a8a92", marginLeft: "6px" }}>→</span>
                    </div>
                    <span className="chip2">
                      <svg className="sp" viewBox="0 0 32 18" aria-hidden="true">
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
                      Draft 42 follow-ups
                    </span>
                  </div>
                  <div className="kc" id="agK">
                    <h5>TODAY</h5>
                    <div className="kr">
                      <div>
                        <small>
                          <svg className="ico" viewBox="0 0 24 24">
                            <path d="M6.5 3.5h3l1.6 4.2-2.1 1.3a10.5 10.5 0 0 0 5.9 5.9l1.3-2.1 4.2 1.6v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" />
                          </svg>
                          Calls
                        </small>
                        <strong>
                          <span data-n="14">0</span>
                          <em>of 40</em>
                        </strong>
                        <p>
                          <i style={{ "--w": "35%" } as CSSProperties} />
                        </p>
                      </div>
                      <div>
                        <small>
                          <svg className="ico" viewBox="0 0 24 24">
                            <circle cx="12" cy="8" r="3.5" />
                            <path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" />
                          </svg>
                          Connected
                        </small>
                        <strong>
                          <span data-n="9">0</span>
                          <em>of 14</em>
                        </strong>
                        <p>
                          <i style={{ "--w": "64%" } as CSSProperties} />
                        </p>
                      </div>
                      <div>
                        <small>
                          <svg className="ico" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="8" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="12" cy="12" r="1" />
                          </svg>
                          Qualified
                        </small>
                        <strong>
                          <span data-n="3">0</span>
                          <em>of 9</em>
                        </strong>
                        <p>
                          <i style={{ "--w": "33%" } as CSSProperties} />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="win wc" data-p=".16">
            <div className="tb">
              <i />
              <i />
              <i />
              <span>Calling Copilot</span>
            </div>
            <div className="cl">
              <span className="big2">J</span>
              <b>Jason Miller</b>
              <small>Good fit · Senior Software Engineer</small>
              <span className="tm" id="agCallT">04:12</span>
              {" "}
              <div className="mw" id="agWave" />
              <div className="tr" id="agTr">
                <div>
                  <b>
                    {"Jason "}
                    <small>0:55</small>
                  </b>
                  Can we start onboarding next month?
                </div>
                <div>
                  <b>
                    {"Mike "}
                    <small>1:09</small>
                  </b>
                  Yes, we can have your team live in two weeks.
                </div>
              </div>
              <div className="coach" id="agCoach">
                {"✦ "}
                <b style={{ fontWeight: "600" }}>Coach:</b>
                {" Ask about team size, then send the quote."}
              </div>
              <div className="hang">
                <span>
                  <svg className="ico" viewBox="0 0 24 24">
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5.5 11a6.5 6.5 0 0 0 13 0" />
                  </svg>
                </span>
                <span>
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M3 13c5-4 13-4 18 0l-2 3-4-1v-2a10 10 0 0 0-6 0v2l-4 1z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
          <div className="win wt" data-p=".22">
            <div className="tb">
              <i />
              <i />
              <i />
              <span>Time Clock</span>
            </div>
            <div className="tcard">
              <div className="lime">
                <small>Time Clock</small>
                <strong id="agTick">1h 38m 58s</strong>
              </div>
              <div className="row">
                <span>Clocked In</span>
                <b style={{ fontWeight: "500" }}>9:02 AM</b>
              </div>
              <div className="btns">
                <div className="ab">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3M12 3v3" />
                  </svg>
                  Add Break
                </div>
                <div className="co">
                  <svg className="ico" viewBox="0 0 24 24">
                    <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10" />
                  </svg>
                  Clock Out
                </div>
              </div>
            </div>
          </div>
          <div className="toast">
            <i>✓</i>
            <div>
              <b style={{ fontWeight: "500" }}>Deals Won · 2 of 2</b>
              <small>Quote accepted · posted to Books</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
