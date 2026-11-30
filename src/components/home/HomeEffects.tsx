"use client";

import { useEffect } from "react";

/**
 * All interactive behaviour of the home page (intro transition, nav menus,
 * reveal-on-scroll, product scenes, copilot, Mesh chat, CRM stories, sticky
 * features, connected-intelligence counters).
 *
 * Ported 1:1 from the original static site's inline <script>. Every listener,
 * observer and timer is torn down on unmount so it is safe under React
 * Strict Mode and client-side navigation.
 */
export default function HomeEffects() {
  useEffect(() => {
    const ac = new AbortController();
    const signal = ac.signal;
    const observers: IntersectionObserver[] = [];
    const timeouts = new Set<number>();
    const intervals = new Set<number>();

    const setTimeout = (f: () => void, ms?: number) => {
      const id = window.setTimeout(() => {
        timeouts.delete(id);
        f();
      }, ms);
      timeouts.add(id);
      return id;
    };
    const clearTimeout = (id?: number) => {
      if (id === undefined) return;
      window.clearTimeout(id);
      timeouts.delete(id);
    };
    const setInterval = (f: () => void, ms: number) => {
      const id = window.setInterval(f, ms);
      intervals.add(id);
      return id;
    };
    const clearInterval = (id?: number) => {
      if (id === undefined) return;
      window.clearInterval(id);
      intervals.delete(id);
    };
    const on = <K extends keyof WindowEventMap>(
      type: K,
      fn: (e: WindowEventMap[K]) => void,
      opts: AddEventListenerOptions = {},
    ) => window.addEventListener(type, fn, { ...opts, signal });
    const observe = (cb: IntersectionObserverCallback, opts: IntersectionObserverInit, el: Element) => {
      const o = new IntersectionObserver(cb, opts);
      o.observe(el);
      observers.push(o);
      return o;
    };

    const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    const B = document.body,
      hdr = $("#hdr"),
      intro = $(".istage"),
      slot = $("#slot");

    /* intro: measure the middle card so the photo lands exactly on it */
    const IMG = 1333 / 2000;
    const cover = (w: number, h: number, px: number, py: number) => {
      let iw = w,
        ih = w / IMG;
      if (ih < h) {
        ih = h;
        iw = h * IMG;
      }
      return { x: (w - iw) * px, y: (h - ih) * py, w: iw, h: ih };
    };
    const measure = () => {
      const a = intro.getBoundingClientRect(),
        r = slot.getBoundingClientRect(),
        W = a.width,
        H = a.height;
      const sx = r.left - a.left,
        sy = r.top - a.top,
        sw = r.width,
        sh = r.height,
        S = intro.style;
      (
        [
          ["--sx", sx],
          ["--sy", sy],
          ["--sw", sw],
          ["--sh", sh],
          ["--ct", sy],
          ["--cl", sx],
          ["--cr", W - sx - sw],
          ["--cb", H - sy - sh],
        ] as const
      ).forEach(([k, v]) => S.setProperty(k, v + "px"));
      const A = cover(W, H, 0.5, 0.3),
        c = cover(sw, sh, 0.5, 0.4),
        k = c.w / A.w;
      S.setProperty("--ax", A.x + "px");
      S.setProperty("--ay", A.y + "px");
      S.setProperty("--aw", A.w + "px");
      S.setProperty("--ah", A.h + "px");
      S.setProperty("--ts", String(k));
      S.setProperty("--tx", sx + c.x - A.x + "px");
      S.setProperty("--ty", sy + c.y - A.y + "px");
      intro.dataset.measured = "1"; // CSS shows the exact-size photo and the card frame from here on
    };
    measure();
    on("resize", measure);
    document.fonts?.ready.then(() => !signal.aborted && measure());

    /* Scrolling down from the top plays the photo-to-cards transition and nothing
       else; the page only scrolls normally after it has finished. Scrolling back
       up to the top plays it in reverse (the centre card grows back to full
       screen) every time: as soon as an upward scroll reaches the top, or on any
       upward gesture while already at the top. Input is swallowed while a
       transition runs, so wheel/trackpad momentum can't skip or re-trigger it. */
    let go = false,
      lockT = 0,
      lastY = scrollY,
      topArrival = false, // an upward scroll reached the top while a transition was running
      ty0: number | null = null,
      tUsed = false;
    const locked = () => performance.now() < lockT;
    const atTop = () => scrollY <= 2;
    /* Once a transition (and any momentum it swallowed) is over, make the intro
       agree with where the page actually is. This catches trackpad gestures
       Chrome won't let us cancel, without toggling more than once per transition. */
    const html = document.documentElement;
    const settle = () => {
      if (signal.aborted) return;
      if (locked()) {
        setTimeout(settle, lockT - performance.now() + 20);
        return;
      }
      html.classList.remove("ilock");
      if (!go && scrollY > 2) setGo(true);
      else if (go && scrollY <= 2 && topArrival) setGo(false);
      topArrival = false;
    };
    function setGo(g: boolean) {
      if (g === go) return;
      go = g;
      B.classList.toggle("go", g);
      lockT = performance.now() + (RM ? 300 : 1150);
      topArrival = false;
      /* Freeze the page itself while the intro animates. preventDefault alone isn't
         enough: when a trackpad gesture starts without the cursor having moved since
         the previous one, Chrome treats it as a continuation of that earlier
         (uncancelled) scroll and makes its wheel events non-cancelable, so the page
         would scroll under the transition. Any pixels that already leaked are undone. */
      if (scrollY < innerHeight / 2) {
        if (scrollY > 0) {
          scrollTo({ top: 0, behavior: "instant" });
          lastY = 0; // a snap back, not an upward arrival at the top
        }
        html.classList.add("ilock");
      }
      setTimeout(settle, lockT - performance.now() + 20);
    }

    /* Wheel and laptop trackpads. Trackpads send many small (often sub-pixel)
       deltas plus a long momentum tail, and Chrome only lets a two-finger
       gesture be cancelled if its *first* event is cancelled. So at the top
       every event in the transition's direction is cancelled, however small,
       and the transition itself waits for ~24px of mostly vertical travel, so
       resting fingers and sideways swipes don't trigger it. */
    let acc = 0,
      accT = 0;
    const SWIPE = 24;
    on(
      "wheel",
      (e) => {
        if (e.ctrlKey) return; // pinch-zoom
        const now = performance.now();
        if (locked()) {
          if (e.cancelable) e.preventDefault();
          lockT = Math.max(lockT, now + 150); /* swallow trackpad momentum */
          acc = 0;
          return;
        }
        if (!atTop()) {
          acc = 0;
          return;
        }
        const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
        const dx = e.deltaMode === 1 ? e.deltaX * 16 : e.deltaMode === 2 ? e.deltaX * innerWidth : e.deltaX;
        const toward = go ? dy < 0 : dy > 0; // the direction that plays the next transition
        if (!toward) return; // e.g. scrolling down when the cards are already shown: normal page scroll
        if (e.cancelable) e.preventDefault();
        if (Math.abs(dy) <= Math.abs(dx)) return; // mostly sideways: don't count it
        if (now - accT > 220) acc = 0; // new gesture
        accT = now;
        acc += Math.abs(dy);
        if (acc >= SWIPE) {
          acc = 0;
          setGo(!go);
        }
      },
      { passive: false },
    );
    on(
      "touchstart",
      (e) => {
        ty0 = e.touches[0].clientY;
        tUsed = false;
      },
      { passive: true },
    );
    on(
      "touchmove",
      (e) => {
        if (ty0 == null) return;
        const dy = ty0 - e.touches[0].clientY;
        if (tUsed || locked()) {
          if (tUsed && e.cancelable) e.preventDefault();
          return;
        }
        if (!atTop()) return;
        if (!go && dy > 8) {
          tUsed = true;
          if (e.cancelable) e.preventDefault();
          setGo(true);
        } else if (go && dy < -8) {
          tUsed = true;
          if (e.cancelable) e.preventDefault();
          setGo(false);
        }
      },
      { passive: false },
    );
    on(
      "touchend",
      () => {
        ty0 = null;
      },
      { passive: true },
    );
    on("keydown", (e) => {
      const t = e.target as Element | null;
      if (t?.closest && t.closest("input,textarea,select,[contenteditable]")) return;
      const dn = ["ArrowDown", "PageDown", " ", "Spacebar"].includes(e.key),
        up = ["ArrowUp", "PageUp"].includes(e.key);
      if (locked() && (dn || up)) {
        e.preventDefault();
        return;
      }
      if (!atTop()) return;
      if (!go && dn) {
        e.preventDefault();
        setGo(true);
      } else if (go && up) {
        e.preventDefault();
        setGo(false);
      }
    });

    /* scroll-scrubbed: Mesh glow grows, closing image drifts */
    const pw = $("#pw");
    const asc = $(".ascent");
    const scrub = () => {
      if (RM) return;
      const vh = innerHeight;
      const p = pw.getBoundingClientRect(),
        g = clamp((vh - p.top) / (vh + p.height));
      pw.style.setProperty("--gs", (0.8 + 0.4 * g).toFixed(3));
      const a = asc.getBoundingClientRect(),
        h = clamp((vh - a.top) / (vh + a.height));
      asc.style.setProperty("--ay", ((0.5 - h) * 60).toFixed(1) + "px");
    };

    const onScroll = () => {
      const y = scrollY;
      const reachedTop = y <= 2 && lastY > 2; // upward scroll (wheel, momentum, touch, scrollbar, Home key, #top link)
      if (locked()) {
        // never toggle mid-transition; settle() reconciles once it ends
        if (reachedTop) topArrival = true;
        else if (y > 2) topArrival = false;
      } else if (y > 2 && !go) setGo(true);
      else if (reachedTop && go) setGo(false);
      lastY = scrollY; // live value: setGo may have just snapped the page back to the top
      hdr.classList.toggle("solid", y > 60);
      scrub();
    };
    on("scroll", onScroll, { passive: true });

    /* nav */
    const tops = $$<HTMLButtonElement>(".top[aria-controls]");
    const panelOf = (b: HTMLElement) => $("#" + b.getAttribute("aria-controls"));
    const closeAll = (x?: HTMLElement) =>
      tops.forEach((b) => {
        if (b !== x) {
          b.setAttribute("aria-expanded", "false");
          panelOf(b).classList.remove("open");
        }
      });
    tops.forEach((b) => {
      const p = panelOf(b),
        li = b.parentElement!;
      let t: number | undefined;
      const open = () => {
        clearTimeout(t);
        closeAll(b);
        b.setAttribute("aria-expanded", "true");
        p.classList.add("open");
      };
      const shut = () => {
        t = setTimeout(() => {
          b.setAttribute("aria-expanded", "false");
          p.classList.remove("open");
        }, 120);
      };
      b.addEventListener("click", () => (b.getAttribute("aria-expanded") === "true" ? shut() : open()), { signal });
      li.addEventListener("mouseenter", open, { signal });
      li.addEventListener("mouseleave", shut, { signal });
      p.addEventListener("click", () => closeAll(), { signal });
    });
    const dr = $("#drawer"),
      bg = $("#burger");
    const drawer = (o: boolean) => {
      dr.classList.toggle("open", o);
      dr.inert = !o;
      bg.setAttribute("aria-expanded", String(o));
      document.documentElement.style.overflow = o ? "hidden" : "";
    };
    on("keydown", (e) => {
      if (e.key === "Escape") {
        closeAll();
        drawer(false);
      }
    });
    bg.addEventListener("click", () => drawer(true), { signal });
    $("#dx").addEventListener("click", () => drawer(false), { signal });
    dr.addEventListener(
      "click",
      (e) => {
        if ((e.target as Element).closest("a")) drawer(false);
      },
      { signal },
    );

    /* reveal */
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );
    observers.push(io);
    $$("[data-r]").forEach((el) => {
      const sib = [...el.parentElement!.children].filter((x) => x.hasAttribute("data-r"));
      el.style.transitionDelay = Math.min(sib.indexOf(el), 4) * 0.08 + "s";
      io.observe(el);
    });

    /* scenes */
    {
      const bgs = $$(".sc-bg"),
        scs = $$(".sc-card"),
        tgs = $$(".tg");
      let si = 0,
        auto = !RM,
        timer: number | undefined,
        inView = false;
      const show = (i: number, user?: boolean) => {
        si = i;
        bgs.forEach((b, j) => b.classList.toggle("on", j === i));
        scs.forEach((c, j) => c.classList.toggle("on", j === i));
        tgs.forEach((t, j) => {
          t.setAttribute("aria-pressed", String(j === i));
          t.classList.remove("run");
        });
        const tw = tgs[i].parentElement!;
        if (tw.scrollWidth > tw.clientWidth)
          tw.scrollTo({ left: tgs[i].offsetLeft - 24, behavior: RM ? "auto" : "smooth" });
        if (user) auto = false;
        clearTimeout(timer);
        if (auto && inView) {
          void tgs[i].offsetWidth;
          tgs[i].classList.add("run");
          timer = setTimeout(() => show((si + 1) % tgs.length), 7000);
        }
      };
      tgs.forEach((t, i) => t.addEventListener("click", () => show(i, true), { signal }));
      $$("[data-s]").forEach((a) => a.addEventListener("click", () => show(+a.dataset.s!, true), { signal }));
      observe(
        ([e]) => {
          inView = e.isIntersecting;
          if (inView && auto) show(si);
          else clearTimeout(timer);
        },
        { threshold: 0.5 },
        $("#products"),
      );
      let secs = 1 * 3600 + 38 * 60 + 12;
      const tick = $("#tick");
      setInterval(() => {
        secs++;
        const h = Math.floor(secs / 3600),
          m = Math.floor(secs / 60) % 60,
          s = secs % 60;
        tick.textContent = `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      }, 1000);
    }

    /* copilot */
    {
      $("#wave").innerHTML = Array.from(
        { length: 44 },
        (_, k) => `<i style="--k:${k};--h:${22 + Math.round(Math.abs(Math.sin(k * 1.9) * Math.cos(k * 0.4)) * 78)}%"></i>`,
      ).join("");
      const call = $("#call");
      let cs = 235,
        ct: number | undefined;
      const playPane = (id: string) => {
        $$(".pane").forEach((p) => p.classList.toggle("on", p.id === id));
        const ls = $$("#" + id + " .ln2");
        ls.forEach((l) => l.classList.remove("in"));
        ls.forEach((l, i) => setTimeout(() => l.classList.add("in"), RM ? 0 : 350 + i * 650));
      };
      $$(".seg button").forEach((b) =>
        b.addEventListener(
          "click",
          () => {
            $$(".seg button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
            playPane("p-" + b.dataset.v);
          },
          { signal },
        ),
      );
      observe(
        ([e]) => {
          call.classList.toggle("play", e.isIntersecting);
          if (e.isIntersecting) {
            if (!call.dataset.seen) {
              call.dataset.seen = "1";
              playPane("p-live");
            }
            clearInterval(ct);
            ct = setInterval(() => {
              cs++;
              $("#ctime").textContent =
                String(Math.floor(cs / 60)).padStart(2, "0") + ":" + String(cs % 60).padStart(2, "0");
            }, 1000);
          } else clearInterval(ct);
        },
        { threshold: 0.35 },
        call,
      );
    }

    /* mesh chat */
    {
      const bubs = $$("#chat .bub");
      let mt: number[] = [];
      const runChat = () => {
        mt.forEach(clearTimeout);
        mt = [];
        bubs.forEach((b) => b.classList.remove("show", "in"));
        const seq = [
          [0, 300],
          [1, 1300],
          [2, 2600],
          [3, 4200],
          [4, 5600],
          [5, 6800],
        ];
        seq.forEach(([i, t]) =>
          mt.push(
            setTimeout(
              () => {
                if (i === 2) bubs[1].classList.remove("show", "in");
                bubs[i].classList.add("show");
                requestAnimationFrame(() => requestAnimationFrame(() => bubs[i].classList.add("in")));
              },
              RM ? 0 : t,
            ),
          ),
        );
        if (!RM) mt.push(setTimeout(runChat, 12000));
      };
      observe(
        ([e]) => {
          if (e.isIntersecting) runChat();
          else mt.forEach(clearTimeout);
        },
        { threshold: 0.4 },
        pw,
      );
    }

    /* agentic sales: scale the canvas, parallax the windows, loop the stories */
    {
      const st = $("#agStage"),
        wins = $$("#agStage .win");
      const fit = () => {
        const w = st.clientWidth;
        // grows past 1x on large screens (1800px+) so the app windows don't float in empty space
        const max = innerWidth >= 1800 ? 1.4 : 1;
        st.style.setProperty("--k", Math.max(0.52, Math.min(max, (w - 32) / 1200)).toFixed(4));
      };
      fit();
      on("resize", fit);
      const par = () => {
        if (RM) return;
        const r = st.getBoundingClientRect(),
          c = r.top + r.height / 2 - innerHeight / 2;
        wins.forEach((w) => w.style.setProperty("--py", (-c * +w.dataset.p!).toFixed(1) + "px"));
      };
      on("scroll", par, { passive: true });
      par();
      $("#agWave").innerHTML = Array.from(
        { length: 30 },
        (_, k) => `<i style="--k:${k};--h:${25 + Math.round(Math.abs(Math.sin(k * 1.3)) * 75)}%"></i>`,
      ).join("");
      const rows = $$("#agStage .lr2"),
        tr = $$("#agTr div"),
        coach = $("#agCoach"),
        ty = $("#agType"),
        ph = $("#agPh"),
        kp = $("#agK"),
        nums = $$("#agK [data-n]"),
        cnl = $("#agCnl"),
        spa = $("#agSpa"),
        acts = $("#agActs");
      const phrase = "Who should I call first today?";
      let tt: number[] = [],
        ct: number | undefined,
        cs = 252,
        tk = 1 * 3600 + 38 * 60 + 58;
      const count = (e: HTMLElement) => {
        const n = +e.dataset.n!,
          t0 = performance.now();
        const f = (t: number) => {
          const k = Math.min(1, (t - t0) / 1100);
          e.textContent = String(Math.round(n * (1 - Math.pow(1 - k, 3))));
          if (k < 1 && !signal.aborted) requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
      };
      const story = () => {
        tt.forEach(clearTimeout);
        tt = [];
        [...rows, ...tr, coach, spa, acts].forEach((e) => e.classList.remove("in"));
        kp.classList.remove("go-k");
        nums.forEach((e) => (e.textContent = "0"));
        ty.textContent = "";
        ph.style.display = "";
        cnl.classList.remove("ring");
        const at = (ms: number, f: () => void) => tt.push(setTimeout(f, RM ? 0 : ms));
        at(700, () => {
          ph.style.display = "none";
        });
        for (let i = 1; i <= phrase.length; i++)
          at(700 + i * 45, () => {
            ty.textContent = phrase.slice(0, i);
          });
        at(2400, () => spa.classList.add("in"));
        rows.forEach((e, i) => at(3000 + i * 450, () => e.classList.add("in")));
        at(4500, () => acts.classList.add("in"));
        at(5200, () => cnl.classList.add("ring"));
        at(5000, () => {
          kp.classList.add("go-k");
          nums.forEach(count);
        });
        tr.forEach((e, i) => at(1800 + i * 1300, () => e.classList.add("in")));
        at(4600, () => coach.classList.add("in"));
        at(12000, story);
      };
      const fmt = (t: number) =>
        `${Math.floor(t / 3600)}h ${String(Math.floor(t / 60) % 60).padStart(2, "0")}m ${String(t % 60).padStart(2, "0")}s`;
      observe(
        ([e]) => {
          if (e.isIntersecting) {
            story();
            clearInterval(ct);
            ct = setInterval(() => {
              cs++;
              tk++;
              $("#agCallT").textContent =
                String(Math.floor(cs / 60)).padStart(2, "0") + ":" + String(cs % 60).padStart(2, "0");
              $("#agTick").textContent = fmt(tk);
            }, 1000);
          } else {
            tt.forEach(clearTimeout);
            clearInterval(ct);
          }
        },
        { threshold: 0.25 },
        st,
      );
    }

    /* CRM features: sticky scroll drives the active item */
    {
      const sec = $("#crm-features"),
        lis = $$("#fn li"),
        bar = $("#fn .fbar"),
        pan = $$("#crm-features .fp"),
        n = lis.length;
      let cur = -1;
      const wide = () => matchMedia("(min-width:901px)").matches;
      const set = (i: number) => {
        if (i === cur) return;
        cur = i;
        lis.forEach((l, j) => l.classList.toggle("on", j === i));
        pan.forEach((p, j) => {
          if (j === i) {
            p.classList.remove("on");
            void p.offsetWidth;
            p.classList.add("on");
          } else p.classList.remove("on");
        });
        const li = lis[i];
        requestAnimationFrame(() => {
          bar.style.setProperty("--y", li.offsetTop + "px");
          bar.style.setProperty("--h", li.querySelector("button")!.offsetHeight + "px");
        });
      };
      const fitP = () => {
        if (wide()) {
          pan.forEach((p) => p.style.removeProperty("--fz"));
          return;
        }
        pan.forEach((p) => p.style.setProperty("--fz", Math.min(1, p.clientWidth / 660).toFixed(4)));
      };
      /* The section keeps its full scroll length in both directions. (The original
         collapsed it after the first pass and corrected scrollY to compensate,
         which jumped visibly whenever smooth/momentum scrolling was in flight.) */
      const upd = () => {
        if (!wide()) {
          fitP();
          pan.forEach((p) => p.classList.add("on"));
          return;
        }
        const r = sec.getBoundingClientRect(),
          span = sec.offsetHeight - innerHeight;
        if (r.top > innerHeight || r.bottom < 0) return; // off screen: nothing to drive
        const k = clamp(-r.top / span);
        set(Math.min(n - 1, Math.floor(k * n * 0.999)));
      };
      on("scroll", upd, { passive: true });
      on("resize", () => {
        cur = -1;
        upd();
      });
      lis.forEach((l, i) =>
        l.querySelector("button")!.addEventListener(
          "click",
          () => {
            const span = sec.offsetHeight - innerHeight;
            scrollTo({ top: sec.offsetTop + (span * (i + 0.5)) / n, behavior: RM ? "auto" : "smooth" });
          },
          { signal },
        ),
      );
      set(0);
      upd();
      setTimeout(() => {
        cur = -1;
        upd();
      }, 400);
    }

    /* connected intelligence: animate while visible, count last night's work */
    {
      const uc = $("#connected"),
        nums = $$("#night [data-n]");
      let done = false;
      observe(([e]) => uc.classList.toggle("on", e.isIntersecting), { threshold: 0.15 }, uc);
      observe(
        ([e]) => {
          if (e.isIntersecting && !done) {
            done = true;
            nums.forEach((el) => {
              const n = +el.dataset.n!,
                t0 = performance.now();
              const f = (t: number) => {
                const k = Math.min(1, (t - t0) / 1400);
                el.textContent = String(Math.round(n * (1 - Math.pow(1 - k, 3))));
                if (k < 1 && !signal.aborted) requestAnimationFrame(f);
              };
              if (RM) el.textContent = String(n);
              else requestAnimationFrame(f);
            });
          }
        },
        { threshold: 0.4 },
        $("#night"),
      );
    }

    onScroll();

    return () => {
      ac.abort();
      observers.forEach((o) => o.disconnect());
      timeouts.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
      B.classList.remove("go");
      html.classList.remove("ilock");
      document.documentElement.style.overflow = "";
    };
  }, []);

  return null;
}
