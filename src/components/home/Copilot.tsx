import type { CSSProperties } from "react";

/** Calling Copilot */
export default function Copilot() {
  return (
    <section className="band dark c" id="copilot">
      <span className="ag-eb dk" data-r="">
        <i style={{ "--a": "#8B5CF6" } as CSSProperties} />
        Calling Copilot
      </span>
      {" "}
      <h2 data-r="">Every call, written up for you.</h2>
      <p className="sub" data-r="" style={{ marginTop: "16px" }}>
        Calling Copilot listens, writes the notes and updates the deal, so every call leaves a record and nothing lives in one person’s memory.
      </p>
      {" "}
      <a className="pill w" data-r="" href="#demo">See Calling Copilot</a>
      {" "}
      <div className="stage" data-r="">
        <div className="device">
          <div className="screen" id="call">
            <div className="caller">
              <div className="who">
                <span className="av">AR</span>
                <div>
                  <b>Adam Ross</b>
                  <span>New lead · Owner: Mike</span>
                </div>
                <span className="live">
                  <i />
                  Live
                </span>
              </div>
              <div className="wave" id="wave" />
              <div className="timer" id="ctime">03:55</div>
            </div>
            <div className="notes">
              <div className="pane on" id="p-live">
                <h4>
                  <span>Live notes</span>
                  <span>Calling Copilot</span>
                </h4>
                <div className="ln2">
                  <b>00:42</b>
                  <span>Wants a 3-bedroom, ready by March</span>
                </div>
                <div className="ln2">
                  <b>02:10</b>
                  <span>Budget confirmed. Prefers the north block</span>
                </div>
                <div className="ln2">
                  <b>03:55</b>
                  <span>Site visit Saturday, 11:00</span>
                </div>
              </div>
              <div className="pane" id="p-after">
                <h4>
                  <span>After the call</span>
                  <span>Done for you</span>
                </h4>
                <div className="ln2">
                  <span className="ok">✓</span>
                  <span>
                    {"Deal moved to "}
                    <b style={{ width: "auto", color: "#fff" }}>Proposal</b>
                  </span>
                </div>
                <div className="ln2">
                  <span className="ok">✓</span>
                  <span>Quote Q-1042 drafted from the notes</span>
                </div>
                <div className="ln2">
                  <span className="ok">✓</span>
                  <span>Visit booked, Saturday 11:00, invite sent</span>
                </div>
                <div className="ln2">
                  <span className="ok">✓</span>
                  <span>Summary on Adam’s record for the whole team</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {" "}
        <div className="seg" role="group" aria-label="Call view">
          <button aria-pressed="true" data-v="live">During the call</button>
          <button aria-pressed="false" data-v="after">After the call</button>
        </div>
      </div>
    </section>
  );
}
