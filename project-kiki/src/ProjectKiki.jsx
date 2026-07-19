import React, { useState, useMemo, useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  Design tokens                                                      */
/* ------------------------------------------------------------------ */
const C = {
  cream: "#FBF6EC",
  paper: "#FFFDF7",
  paperEdge: "#EFE5D2",
  lavender: "#7B6AA8",
  lavenderSoft: "#EFE9FA",
  lavenderMid: "#B7A6DD",
  yellow: "#E9C46A",
  yellowSoft: "#FAF0D3",
  ink: "#3B3540",
  inkSoft: "#6E6675",
  sage: "#9CB49A",
  blush: "#E7B6C4",
};

const font = {
  sans: "'Outfit', ui-sans-serif, system-ui, sans-serif",
  hand: "'Caveat', 'Bradley Hand', cursive",
};

const shadowSoft = "0 2px 4px rgba(59,53,64,.04), 0 10px 24px -12px rgba(123,106,168,.28)";
const shadowLift = "0 6px 10px rgba(59,53,64,.05), 0 22px 40px -18px rgba(123,106,168,.42)";

/* ------------------------------------------------------------------ */
/*  Hand-drawn doodles (original SVG paths)                            */
/* ------------------------------------------------------------------ */
const Sparkle = ({ size = 16, color = C.yellow, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} aria-hidden="true">
    <path
      d="M12 2c.6 4.4 2.9 7 7.6 8.1-4.5 1-6.9 3.6-7.6 8-.7-4.5-3-7-7.6-8C9 9.1 11.3 6.5 12 2Z"
      fill={color}
      opacity=".9"
    />
  </svg>
);

const Star4 = ({ size = 12, color = C.lavenderMid, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style} aria-hidden="true">
    <path d="M12 1.5c.4 5.3 5 9.6 10.4 10.4C17 12.8 12.5 17 12 22.5 11.6 17 7 12.8 1.6 11.9 7 11.1 11.5 6.9 12 1.5Z" fill={color} />
  </svg>
);

const Sprout = ({ size = 26, style }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={style} aria-hidden="true">
    <path d="M16 29c0-6.5.4-10.8 1.6-14.6" stroke={C.sage} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M17.4 15.6c3.6-.9 6.4-3.4 7-7.4-4.2-.4-7.2 2.1-8.2 5.8" fill={C.sage} opacity=".85" />
    <path d="M15.8 17.4c-3.1-1.5-4.7-4.2-4.4-7.6 3.6.4 5.7 2.6 6.1 6" fill={C.lavenderMid} opacity=".8" />
  </svg>
);

const Squiggle = ({ w = 120, color = C.yellow, style }) => (
  <svg width={w} height="10" viewBox={`0 0 ${w} 10`} fill="none" style={style} aria-hidden="true" preserveAspectRatio="none">
    <path
      d={`M2 6c ${w * 0.08} -6 ${w * 0.16} 6 ${w * 0.25} 0 s ${w * 0.16} -6 ${w * 0.25} 0 s ${w * 0.16} 6 ${w * 0.25} 0 s ${w * 0.16} -6 ${w * 0.25} 0`}
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      opacity=".75"
    />
  </svg>
);

const Tape = ({ style }) => (
  <div
    className="absolute rounded-sm"
    style={{
      width: 74,
      height: 22,
      background: "linear-gradient(180deg, rgba(233,196,106,.55), rgba(233,196,106,.32))",
      border: "1px solid rgba(233,196,106,.5)",
      transform: "rotate(-6deg)",
      ...style,
    }}
    aria-hidden="true"
  />
);

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */
const QUESTS = [
  {
    day: "Monday",
    code: "Quest 001",
    title: "Build the Studio",
    reward: "✨ Studio Ready",
    time: "1h30",
    stat: "Discipline",
    tasks: ["Create folder structure", "Install Figma Desktop", "Create Behance account", "Organize Pinterest"],
  },
  {
    day: "Tuesday",
    code: "Quest 002",
    title: "Meet Kiki",
    reward: "💜 Brand Foundations",
    time: "1h",
    stat: "Confidence",
    tasks: ["Define mission", "Define personality", "Define values", "Define interests", "Define emotions the brand should evoke"],
  },
  {
    day: "Wednesday",
    code: "Quest 003",
    title: "Inspiration Hunt",
    reward: "🌸 Moodboard Complete",
    time: "1h30",
    stat: "Creativity",
    tasks: ["Create Pinterest board", "Save 20 illustrations", "Save 20 branding projects", "Save 20 editorial layouts", "Save 20 color palettes"],
  },
  {
    day: "Thursday",
    code: "Quest 004",
    title: "Enter Figma",
    reward: "🖥 First Steps",
    time: "1h",
    stat: "Consistency",
    note: "Basics only. Advanced topics stay locked until next week.",
    tasks: ["Learn interface", "Learn frames", "Learn basic tools"],
  },
  {
    day: "Friday",
    code: "Quest 005",
    title: "Character Design",
    reward: "🎨 First Mascot",
    time: "2h",
    stat: "Creativity",
    tasks: ["Simplify Kiki illustration", "Create profile picture version", "Export PNG"],
  },
  {
    day: "Saturday",
    code: "Quest 006",
    title: "Visual Identity",
    reward: "🎁 Identity Draft",
    time: "1h30",
    stat: "Confidence",
    tasks: ["Choose temporary color palette", "Choose typography", "Choose final project name"],
  },
];

const JOURNAL = [
  "What did I learn?",
  "What was difficult?",
  "What am I proud of?",
  "What should I improve next week?",
];

const MILESTONES = [
  "First portfolio project",
  "First Behance post",
  "First freelance client",
  "First R$100 earned",
  "First international client",
  "Leave CLT",
];

const STAT_SOURCES = {
  Discipline: [0, 3],
  Creativity: [2, 4],
  Confidence: [1, 5],
  Consistency: [0, 3, 5],
  "English Practice": [1, 2],
};

/* ------------------------------------------------------------------ */
/*  Persistence                                                        */
/* ------------------------------------------------------------------ */
const STORE_KEY = "project-kiki-v1";

function usePersistentState(key, makeInitial, validate) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(`${STORE_KEY}:${key}`);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (validate(parsed)) return parsed;
      }
    } catch {
      /* corrupted or unavailable storage: fall through to fresh state */
    }
    return makeInitial();
  });

  useEffect(() => {
    try {
      localStorage.setItem(`${STORE_KEY}:${key}`, JSON.stringify(state));
    } catch {
      /* storage full or blocked: app keeps working in memory */
    }
  }, [key, state]);

  return [state, setState];
}

const XP_PER_TASK = 5;
const XP_PER_PROMPT = 5;
const LEVELS = [
  { name: "Creative Apprentice", cap: 100 },
  { name: "Sketchbook Adept", cap: 100 },
  { name: "Studio Regular", cap: 100 },
];

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */
function Check({ checked, onChange, label, id }) {
  return (
    <button
      id={id}
      type="button"
      onClick={onChange}
      aria-pressed={checked}
      className="group flex w-full items-start gap-3 rounded-2xl px-2 py-2 text-left transition-colors duration-200"
      style={{ background: checked ? C.lavenderSoft : "transparent", fontFamily: font.sans }}
      onMouseEnter={(e) => { if (!checked) e.currentTarget.style.background = "rgba(123,106,168,.06)"; }}
      onMouseLeave={(e) => { if (!checked) e.currentTarget.style.background = "transparent"; }}
    >
      <span
        className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg transition-all duration-300"
        style={{
          border: `2px solid ${checked ? C.lavender : "rgba(110,102,117,.35)"}`,
          background: checked ? C.lavender : "rgba(255,255,255,.6)",
          transform: checked ? "rotate(-4deg) scale(1.04)" : "none",
        }}
      >
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
          <path
            d="M3.5 10.8c1.9 1.2 3.2 2.6 4.3 4.4C10 11 12.6 7.3 16.6 4.4"
            stroke={C.paper}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 26,
              strokeDashoffset: checked ? 0 : 26,
              transition: "stroke-dashoffset .35s ease",
            }}
          />
        </svg>
      </span>
      <span
        className="text-sm leading-snug transition-all duration-300"
        style={{
          color: checked ? C.inkSoft : C.ink,
          textDecoration: checked ? "line-through" : "none",
          textDecorationColor: C.lavenderMid,
          opacity: checked ? 0.65 : 1,
        }}
      >
        {label}
      </span>
    </button>
  );
}

function Bar({ label, value, tint }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-sm font-medium" style={{ color: C.ink, fontFamily: font.sans }}>{label}</span>
        <span className="text-lg leading-none" style={{ color: C.inkSoft, fontFamily: font.hand }}>{Math.round(value)}</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full" style={{ background: "rgba(123,106,168,.12)" }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${value}%`,
            background: `linear-gradient(90deg, ${tint}, ${C.lavenderMid})`,
            transition: "width 1.1s cubic-bezier(.22,1,.36,1)",
          }}
        />
      </div>
    </div>
  );
}

function Ring({ pct, size = 116 }) {
  const r = (size - 14) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(123,106,168,.15)" strokeWidth="10" fill="none" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={C.yellow}
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={circ}
        strokeDashoffset={circ - (circ * pct) / 100}
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(.22,1,.36,1)" }}
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Quest card                                                         */
/* ------------------------------------------------------------------ */
function QuestCard({ quest, index, done, toggle }) {
  const [hover, setHover] = useState(false);
  const total = quest.tasks.length;
  const count = done.filter(Boolean).length;
  const complete = count === total;

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative flex flex-col rounded-3xl p-6 pt-8"
      style={{
        background: C.paper,
        border: `1px solid ${complete ? "rgba(123,106,168,.35)" : C.paperEdge}`,
        boxShadow: hover ? shadowLift : shadowSoft,
        transform: hover ? "translateY(-5px) rotate(-.35deg)" : "none",
        transition: "transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease, border-color .35s ease",
      }}
    >
      <Tape style={{ top: -11, left: 26, transform: `rotate(${index % 2 ? 5 : -6}deg)` }} />
      {complete && <Sparkle size={22} style={{ position: "absolute", top: 14, right: 16 }} />}

      <div className="flex items-baseline gap-2">
        <span className="text-2xl leading-none" style={{ fontFamily: font.hand, color: C.lavender }}>{quest.day}</span>
        <span className="text-xs uppercase tracking-widest" style={{ fontFamily: font.sans, color: C.inkSoft, letterSpacing: ".16em" }}>
          {quest.code}
        </span>
      </div>

      <h3 className="mt-1 text-xl font-semibold" style={{ fontFamily: font.sans, color: C.ink }}>{quest.title}</h3>
      <Squiggle w={92} style={{ marginTop: 2, marginBottom: 10 }} />

      <div className="mb-3 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ background: "rgba(123,106,168,.12)" }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${(count / total) * 100}%`,
              background: complete ? C.sage : C.lavenderMid,
              transition: "width .5s cubic-bezier(.22,1,.36,1), background .4s ease",
            }}
          />
        </div>
        <span className="text-xs tabular-nums" style={{ fontFamily: font.sans, color: C.inkSoft }}>{count}/{total}</span>
      </div>

      <div className="flex flex-col gap-0.5">
        {quest.tasks.map((t, i) => (
          <Check key={t} id={`q${index}t${i}`} label={t} checked={done[i]} onChange={() => toggle(index, i)} />
        ))}
      </div>

      {quest.note && (
        <p className="mt-3 text-base leading-tight" style={{ fontFamily: font.hand, color: C.inkSoft }}>{quest.note}</p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4" style={{ borderColor: C.paperEdge }}>
        <span
          className="rounded-full px-3 py-1.5 text-sm font-medium"
          style={{
            fontFamily: font.sans,
            background: complete ? C.yellowSoft : C.lavenderSoft,
            color: complete ? "#8A6C1F" : C.lavender,
            transition: "background .4s ease, color .4s ease",
          }}
        >
          {quest.reward}
        </span>
        <span className="text-lg" style={{ fontFamily: font.hand, color: C.inkSoft }}>~{quest.time}</span>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function ProjectKiki() {
  const [tasks, setTasks] = usePersistentState(
    "tasks",
    () => QUESTS.map((q) => q.tasks.map(() => false)),
    (v) =>
      Array.isArray(v) &&
      v.length === QUESTS.length &&
      v.every((row, i) => Array.isArray(row) && row.length === QUESTS[i].tasks.length)
  );
  const [journal, setJournal] = usePersistentState(
    "journal",
    () => JOURNAL.map(() => ""),
    (v) => Array.isArray(v) && v.length === JOURNAL.length && v.every((s) => typeof s === "string")
  );
  const [milestones, setMilestones] = usePersistentState(
    "milestones",
    () => MILESTONES.map(() => false),
    (v) => Array.isArray(v) && v.length === MILESTONES.length
  );
  const [mounted, setMounted] = useState(false);
  const [burst, setBurst] = useState(0);
  const firstRun = useRef(true);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  const doneTasks = tasks.flat().filter(Boolean).length;
  const doneJournal = journal.filter((s) => s.trim().length > 0).length;
  const xp = doneTasks * XP_PER_TASK + doneJournal * XP_PER_PROMPT;

  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    setBurst((b) => b + 1);
  }, [xp]);

  const level = Math.min(Math.floor(xp / 100), LEVELS.length - 1);
  const xpInLevel = xp - level * 100;
  const levelName = LEVELS[level].name;

  const toggle = (qi, ti) =>
    setTasks((prev) => prev.map((row, i) => (i === qi ? row.map((v, j) => (j === ti ? !v : v)) : row)));

  const stats = useMemo(() => {
    const out = {};
    for (const [name, idxs] of Object.entries(STAT_SOURCES)) {
      const all = idxs.reduce((a, i) => a + QUESTS[i].tasks.length, 0);
      const got = idxs.reduce((a, i) => a + tasks[i].filter(Boolean).length, 0);
      out[name] = 6 + (got / all) * 88;
    }
    out["English Practice"] = Math.min(100, out["English Practice"] + doneJournal * 3);
    return out;
  }, [tasks, doneJournal]);

  const totalTasks = QUESTS.reduce((a, q) => a + q.tasks.length, 0) + JOURNAL.length;
  const weekPct = ((doneTasks + doneJournal) / totalTasks) * 100;

  return (
    <div
      className="min-h-screen w-full px-4 py-8 sm:px-8 lg:px-12"
      style={{
        fontFamily: font.sans,
        color: C.ink,
        background: `radial-gradient(circle at 12% 8%, ${C.lavenderSoft} 0%, transparent 42%), radial-gradient(circle at 92% 4%, ${C.yellowSoft} 0%, transparent 38%), ${C.cream}`,
      }}
    >
      <style>{`
        @keyframes kiki-float { 0%,100% { transform: translateY(0) rotate(0deg);} 50% { transform: translateY(-7px) rotate(6deg);} }
        @keyframes kiki-rise { from { opacity: 0; transform: translateY(18px);} to { opacity: 1; transform: none;} }
        @keyframes kiki-pop { 0% { transform: scale(.4); opacity: 0;} 45% { transform: scale(1.25); opacity: 1;} 100% { transform: scale(1); opacity: 0;} }
        .kiki-float { animation: kiki-float 5.5s ease-in-out infinite; }
        .kiki-rise { animation: kiki-rise .65s cubic-bezier(.22,1,.36,1) both; }
        .kiki-pop { animation: kiki-pop .9s ease-out forwards; }
        button:focus-visible, textarea:focus-visible { outline: 2.5px solid ${C.lavender}; outline-offset: 3px; border-radius: 14px; }
        textarea { resize: vertical; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation: none !important; transition-duration: .01ms !important; }
        }
      `}</style>

      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        {/* Header */}
        <header className="kiki-rise relative overflow-hidden rounded-3xl px-6 py-8 sm:px-10"
          style={{ background: C.paper, border: `1px solid ${C.paperEdge}`, boxShadow: shadowSoft }}>
          <Star4 size={14} style={{ position: "absolute", top: 26, right: "22%" }} className="kiki-float" />
          <Sparkle size={20} style={{ position: "absolute", bottom: 22, right: 40 }} />
          <Star4 size={10} color={C.blush} style={{ position: "absolute", top: 54, right: 72 }} />
          <div className="flex flex-wrap items-center gap-3">
            <Sprout size={34} />
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl" style={{ color: C.ink }}>Project Kiki</h1>
          </div>
          <p className="mt-1 text-2xl sm:text-3xl" style={{ fontFamily: font.hand, color: C.lavender }}>
            Building a creative life, one quest at a time.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="h-2.5 w-full max-w-md overflow-hidden rounded-full sm:w-64" style={{ background: "rgba(123,106,168,.14)" }}>
              <div className="h-full rounded-full"
                style={{ width: `${mounted ? weekPct : 0}%`, background: `linear-gradient(90deg, ${C.yellow}, ${C.lavenderMid})`, transition: "width 1s cubic-bezier(.22,1,.36,1)" }} />
            </div>
            <span className="text-lg" style={{ fontFamily: font.hand, color: C.inkSoft }}>
              week {Math.round(weekPct)}% complete
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main column */}
          <main className="flex flex-col gap-8 lg:col-span-2">
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {QUESTS.map((q, i) => (
                <QuestCard key={q.code} quest={q} index={i} done={tasks[i]} toggle={toggle} />
              ))}
            </section>

            {/* Sunday journal */}
            <section className="relative rounded-3xl p-6 sm:p-8"
              style={{ background: `linear-gradient(180deg, ${C.lavenderSoft}, ${C.paper} 55%)`, border: `1px solid ${C.paperEdge}`, boxShadow: shadowSoft }}>
              <Tape style={{ top: -11, right: 40, transform: "rotate(7deg)" }} />
              <div className="flex items-baseline gap-2">
                <span className="text-2xl leading-none" style={{ fontFamily: font.hand, color: C.lavender }}>Sunday</span>
                <span className="text-xs uppercase" style={{ color: C.inkSoft, letterSpacing: ".16em" }}>Quest 007</span>
              </div>
              <h3 className="mt-1 text-xl font-semibold">Weekly Reflection</h3>
              <p className="mb-5 text-lg" style={{ fontFamily: font.hand, color: C.inkSoft }}>
                Write freely. Each answer is worth {XP_PER_PROMPT} XP.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {JOURNAL.map((prompt, i) => (
                  <label key={prompt} className="flex flex-col gap-2">
                    <span className="text-xl" style={{ fontFamily: font.hand, color: C.lavender }}>{prompt}</span>
                    <textarea
                      rows={3}
                      value={journal[i]}
                      onChange={(e) => setJournal((p) => p.map((v, j) => (j === i ? e.target.value : v)))}
                      placeholder="Start writing…"
                      className="w-full rounded-2xl border p-3 text-sm leading-relaxed"
                      style={{ background: C.paper, borderColor: journal[i].trim() ? C.lavenderMid : C.paperEdge, color: C.ink, transition: "border-color .3s ease" }}
                    />
                  </label>
                ))}
              </div>
              <div className="mt-5 inline-flex rounded-full px-3 py-1.5 text-sm font-medium" style={{ background: C.yellowSoft, color: "#8A6C1F" }}>
                ⭐ +100 XP when all four are answered
              </div>
            </section>

            {/* Character stats */}
            <section className="rounded-3xl p-6 sm:p-8" style={{ background: C.paper, border: `1px solid ${C.paperEdge}`, boxShadow: shadowSoft }}>
              <div className="mb-1 flex items-center gap-2">
                <Star4 size={14} />
                <h2 className="text-xl font-semibold">Character Stats</h2>
              </div>
              <p className="mb-6 text-lg" style={{ fontFamily: font.hand, color: C.inkSoft }}>
                These grow as you finish quests, not as you plan them.
              </p>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {Object.entries(stats).map(([name, v], i) => (
                  <Bar key={name} label={name} value={mounted ? v : 4} tint={[C.lavender, C.yellow, C.blush, C.sage, C.lavenderMid][i % 5]} />
                ))}
              </div>
            </section>

            {/* Milestones */}
            <section className="rounded-3xl p-6 sm:p-8" style={{ background: C.paper, border: `1px solid ${C.paperEdge}`, boxShadow: shadowSoft }}>
              <div className="mb-1 flex items-center gap-2">
                <Sparkle size={16} color={C.lavenderMid} />
                <h2 className="text-xl font-semibold">Future Milestones</h2>
              </div>
              <p className="mb-5 text-lg" style={{ fontFamily: font.hand, color: C.inkSoft }}>
                Long game. Check one whenever it actually happens.
              </p>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {MILESTONES.map((m, i) => (
                  <Check key={m} label={m} checked={milestones[i]} onChange={() => setMilestones((p) => p.map((v, j) => (j === i ? !v : v)))} />
                ))}
              </div>
            </section>
          </main>

          {/* Side panel */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-8 lg:self-start">
            <div className="relative overflow-hidden rounded-3xl p-6"
              style={{ background: `linear-gradient(160deg, ${C.lavender}, #6A5B95)`, boxShadow: shadowLift, color: C.paper }}>
              <Star4 size={12} color="rgba(255,255,255,.55)" style={{ position: "absolute", top: 18, right: 24 }} className="kiki-float" />
              <span className="text-xs uppercase" style={{ letterSpacing: ".18em", opacity: .8 }}>Current mission</span>
              <p className="mt-2 text-2xl leading-snug" style={{ fontFamily: font.hand }}>
                Become an international freelance branding designer.
              </p>
            </div>

            <div className="relative rounded-3xl p-6 text-center" style={{ background: C.paper, border: `1px solid ${C.paperEdge}`, boxShadow: shadowSoft }}>
              <span className="text-xs uppercase" style={{ letterSpacing: ".18em", color: C.inkSoft }}>Current level</span>
              <div className="relative mx-auto mt-4 flex h-[116px] w-[116px] items-center justify-center">
                <Ring pct={mounted ? xpInLevel : 0} />
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-semibold leading-none">{level + 1}</span>
                  <span className="text-lg leading-none" style={{ fontFamily: font.hand, color: C.inkSoft }}>level</span>
                </div>
                {burst > 0 && <Sparkle key={burst} size={26} style={{ position: "absolute", top: -6, right: -6 }} className="kiki-pop" />}
              </div>
              <p className="mt-4 text-xl" style={{ fontFamily: font.hand, color: C.lavender }}>{levelName}</p>
              <div className="mt-4 h-3 w-full overflow-hidden rounded-full" style={{ background: "rgba(123,106,168,.14)" }}>
                <div className="h-full rounded-full"
                  style={{ width: `${xpInLevel}%`, background: `linear-gradient(90deg, ${C.yellow}, ${C.lavenderMid})`, transition: "width .7s cubic-bezier(.22,1,.36,1)" }} />
              </div>
              <p className="mt-2 text-sm tabular-nums" style={{ color: C.inkSoft }}>{xpInLevel} / 100 XP</p>
            </div>

            <div className="rounded-3xl p-6" style={{ background: C.yellowSoft, border: "1px solid rgba(233,196,106,.45)", boxShadow: shadowSoft }}>
              <span className="text-xs uppercase" style={{ letterSpacing: ".18em", color: "#8A6C1F" }}>This week</span>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-4xl font-semibold leading-none" style={{ color: C.ink }}>{doneTasks + doneJournal}</span>
                <span className="pb-1 text-lg" style={{ fontFamily: font.hand, color: C.inkSoft }}>of {totalTasks} steps done</span>
              </div>
              <p className="mt-3 text-lg leading-tight" style={{ fontFamily: font.hand, color: C.inkSoft }}>
                Each task is worth {XP_PER_TASK} XP. Small moves, every day.
              </p>
            </div>
          </aside>
        </div>

        <footer className="pb-4 text-center text-lg" style={{ fontFamily: font.hand, color: C.inkSoft }}>
          Kiki grows a little every time you check a box.
        </footer>
      </div>
    </div>
  );
}
