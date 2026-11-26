import type { CSSProperties } from "react";

/** Mesh */
export default function Mesh() {
  return (
    <section className="band dark" id="mesh">
      <div className="mesh">
        <div>
          <span className="ag-eb dk" data-r="">
            <i style={{ "--a": "#10B981" } as CSSProperties} />
            Mesh
          </span>
          {" "}
          <h2 data-r="">All your channels, communities and people in one inbox.</h2>
          <p className="sub" data-r="" style={{ marginTop: "16px" }}>
            Mesh brings your WhatsApp, Instagram and Messenger chats together.
          </p>
          <div className="chans" data-r="">
            <span>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path fill="#25D366" d="M16 2.5C8.6 2.5 2.6 8.4 2.6 15.7c0 2.6.8 5 2.1 7.1L2.5 29.5l6.9-2.2c2 1.1 4.3 1.7 6.6 1.7 7.4 0 13.4-5.9 13.4-13.2S23.4 2.5 16 2.5z" />
                <path fill="#fff" d="M11.6 9.3c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.3s1.4 3.8 1.6 4.1c.2.3 2.7 4.3 6.7 5.8 3.3 1.3 4 1 4.7.9.7-.1 2.3-.9 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.7-.5l-2.5-1.2c-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.3.1-.5 0-.7l-1-2.8z" />
              </svg>
              WhatsApp
            </span>
            <span>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <defs>
                  <radialGradient id="igg" cx="28%" cy="108%" r="140%">
                    <stop offset="0" stopColor="#FFDD55" />
                    <stop offset=".1" stopColor="#FFDD55" />
                    <stop offset=".5" stopColor="#FF543E" />
                    <stop offset="1" stopColor="#C837AB" />
                  </radialGradient>
                  <radialGradient id="igb" cx="-10%" cy="5%" r="60%">
                    <stop offset="0" stopColor="#3771C8" />
                    <stop offset=".13" stopColor="#3771C8" />
                    <stop offset="1" stopColor="#6600FF" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#igg)" />
                <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#igb)" />
                <rect x="8" y="8" width="16" height="16" rx="4.8" fill="none" stroke="#fff" strokeWidth="2.2" />
                <circle cx="16" cy="16" r="3.9" fill="none" stroke="#fff" strokeWidth="2.2" />
                <circle cx="21.1" cy="10.9" r="1.3" fill="#fff" />
              </svg>
              Instagram
            </span>
            <span>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <defs>
                  <radialGradient id="msg" cx="19%" cy="99%" r="110%">
                    <stop offset="0" stopColor="#0099FF" />
                    <stop offset=".6" stopColor="#A033FF" />
                    <stop offset=".9" stopColor="#FF5280" />
                    <stop offset="1" stopColor="#FF7061" />
                  </radialGradient>
                </defs>
                <path fill="url(#msg)" d="M16 2.6C8.5 2.6 2.6 8.1 2.6 15.5c0 3.9 1.6 7.2 4.2 9.6v4.4l4.1-2.3c1.6.4 3.2.7 5.1.7 7.5 0 13.4-5.5 13.4-12.9S23.5 2.6 16 2.6z" />
                <path fill="#fff" d="m8 19.6 4.1-6.5c.7-1 2.1-1.3 3-.6l3.3 2.5c.3.2.7.2 1 0l4.4-3.4c.6-.5 1.4.3 1 .9l-4.1 6.5c-.7 1-2.1 1.3-3 .6l-3.3-2.5a.8.8 0 0 0-1 0L9 20.5c-.6.5-1.4-.3-1-.9z" />
              </svg>
              Messenger
            </span>
          </div>
          {" "}
          <a className="pill w" data-r="" href="#demo">See Mesh</a>
        </div>
        <div className="phone-wrap" id="pw">
          <div className="phone">
            <div className="scr">
              <span className="island" />
              {" "}
              <div className="ph-top">
                <span className="av">AR</span>
                <div>
                  <b>Adam Ross</b>
                  <span>WhatsApp · via Mesh</span>
                </div>
              </div>
              <div className="chat" id="chat">
                <div className="bub them">Hi, is the 2-bed in Pearl Heights still available?</div>
                <div className="bub us">
                  <span className="dots3">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="bub us">
                  <small>Mesh</small>
                  Yes, two units on the 4th floor. Would you like to see them on Saturday?
                </div>
                <div className="bub them">Saturday 11 works 👍</div>
                <div className="bub us">
                  <small>Mesh</small>
                  Booked. Mike will meet you at the north gate.
                </div>
                <div className="bub sys">Lead created · Visit booked · Owner: Mike</div>
              </div>
              <div className="ph-bar">Message</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
