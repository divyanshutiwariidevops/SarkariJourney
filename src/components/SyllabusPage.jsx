import { useEffect, useMemo, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import Highlight from "./Highlight";
import {
  RING,
  checkedTopics,
  countHits,
  firstOpenKey,
  itemKey,
  loadDone,
  saveDone,
  moduleCounts,
  moduleText,
  progressLabel,
  sectionText,
  totalTopics
} from "../lib/syllabus";

const SUBJECTS = [
  { to: "/", label: "Maths", end: true },
  { to: "/english", label: "English" },
  { to: "/reasoning", label: "Reasoning" },
  { to: "/gk", label: "GK" }
];

export default function SyllabusPage({ page }) {
  const { syllabus } = page;
  const firstId = syllabus.modules[0].id;
  const [done, setDone] = useState(() => loadDone(page.storageKey));
  const [track, setTrack] = useState("all");
  const [query, setQuery] = useState("");
  const [openModules, setOpenModules] = useState(() => new Set([firstId]));
  const [openSections, setOpenSections] = useState(() => new Set([`${firstId}:0`]));
  const [navOpen, setNavOpen] = useState(false);
  const [activeId, setActiveId] = useState(firstId);
  const searchRef = useRef(null);
  const scrollKey = useRef(null);

  const q = query.trim().toLowerCase();
  const total = useMemo(() => totalTopics(syllabus.modules, done), [syllabus, done]);
  const checked = useMemo(() => checkedTopics(syllabus.modules, done), [syllabus, done]);
  const visibleModules = useMemo(
    () => syllabus.modules.filter((mod) => {
      const trackOk = track === "all" || mod.track === track;
      const match = !q || moduleText(mod).includes(q);
      return trackOk && match;
    }),
    [syllabus, track, q]
  );
  const hits = q ? visibleModules.reduce((sum, mod) => sum + countHits(mod, q), 0) : 0;
  const trackLabel = syllabus.tracks.find((item) => item.id === track)?.label || "All modules";
  const listTitle = q
    ? `${visibleModules.length} module${visibleModules.length === 1 ? "" : "s"} match “${query.trim()}”`
    : `${trackLabel} · ${visibleModules.length} module${visibleModules.length === 1 ? "" : "s"}`;
  const label = progressLabel(checked, total);
  const raw = total ? checked / total : 0;

  useEffect(() => {
    localStorage.setItem(page.storageKey, JSON.stringify([...done]));
  }, [done, page.storageKey]);

  useEffect(() => {
    document.body.className = page.theme;
    document.title = page.documentTitle;
    return () => {
      document.body.className = "";
    };
  }, [page]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!syllabus.modules.some((mod) => mod.id === id)) return;
    setOpenModules((current) => new Set(current).add(id));
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [syllabus]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "/" && document.activeElement !== searchRef.current) {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === "Escape") setNavOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const cards = [...document.querySelectorAll(".module")];
    if (!cards.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveId(visible.target.id);
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0.15, 0.4] });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [visibleModules, q]);

  useEffect(() => {
    if (!scrollKey.current) return undefined;
    const key = scrollKey.current;
    const frame = requestAnimationFrame(() => {
      const input = document.querySelector(`[data-key="${CSS.escape(key)}"]`);
      const target = input?.closest(".topic, .project-item, .scenario-item, .pill, .capstone, .module");
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      scrollKey.current = null;
    });
    return () => cancelAnimationFrame(frame);
  }, [openModules, openSections, query, track]);

  function toggleDone(key, checkedValue) {
    setDone((current) => {
      const next = new Set(current);
      if (checkedValue) next.add(key);
      else next.delete(key);
      saveDone(page.storageKey, next);
      return next;
    });
  }

  function toggleModule(id) {
    setOpenModules((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleSection(id) {
    setOpenSections((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function setAll(open) {
    setOpenModules((current) => {
      const next = new Set(current);
      visibleModules.forEach((mod) => {
        if (open) next.add(mod.id);
        else next.delete(mod.id);
      });
      return next;
    });
    setOpenSections((current) => {
      const next = new Set(current);
      visibleModules.forEach((mod) => {
        (mod.sections || []).forEach((_, index) => {
          const id = `${mod.id}:${index}`;
          if (open) next.add(id);
          else next.delete(id);
        });
      });
      return next;
    });
  }

  function jumpTo(id) {
    setNavOpen(false);
    setOpenModules((current) => new Set(current).add(id));
    const mod = syllabus.modules.find((item) => item.id === id);
    if (q || (track !== "all" && mod && mod.track !== track)) {
      setTrack("all");
      setQuery("");
    }
    scrollKey.current = null;
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function continueLearning() {
    if (checked === total) return;
    for (const mod of syllabus.modules) {
      const pending = firstOpenKey(mod, done);
      if (!pending) continue;
      setTrack("all");
      setQuery("");
      setOpenModules((current) => new Set(current).add(mod.id));
      if (pending.sectionId) {
        setOpenSections((current) => new Set(current).add(pending.sectionId));
      }
      scrollKey.current = pending.key;
      return;
    }
  }

  function resetProgress() {
    if (!done.size) return;
    if (!window.confirm("Clear every checked topic in this browser?")) return;
    const empty = new Set();
    saveDone(page.storageKey, empty);
    setDone(empty);
  }

  const continueText = checked === 0
    ? "Start with the first topic"
    : checked === total
      ? "Syllabus complete"
      : "Continue where you left off";

  return (
    <>
      <a className="skip" href="#modules">Skip to syllabus</a>
      <div className="app">
        <aside className={`rail${navOpen ? " is-open" : ""}`} id="rail" aria-label="Module index">
          <div className="rail-head">
            <a className="brand" href="#top">
              <span className="brand-mark" aria-hidden="true" />
              <span>
                <strong>Sarkari Journey</strong>
                <em>{page.brand}</em>
              </span>
            </a>
            <nav className="subject-switch" aria-label="Subject syllabus">
              {SUBJECTS.map((subject) => (
                <NavLink key={subject.to} to={subject.to} end={subject.end}>{subject.label}</NavLink>
              ))}
            </nav>
            <p className="credit">Made by <strong>Divyanshu Tiwari</strong></p>
          </div>
          <nav className="rail-nav">
            {syllabus.phases.map((phase) => {
              const modules = syllabus.modules.filter((mod) => mod.phase === phase.id);
              if (!modules.length) return null;
              return (
                <div key={phase.id}>
                  <p className="phase-label">{phase.label}</p>
                  {modules.map((mod) => (
                    <button
                      key={mod.id}
                      className={`nav-link${activeId === mod.id ? " is-active" : ""}`}
                      type="button"
                      onClick={() => jumpTo(mod.id)}
                    >
                      <small>{mod.num}</small>
                      <span>{mod.short}</span>
                    </button>
                  ))}
                </div>
              );
            })}
          </nav>
          <div className="rail-foot">
            <div className="rail-meter">
              <span>Study progress</span>
              <strong>{label}</strong>
            </div>
            <div className="meter" aria-hidden="true">
              <span style={{ width: `${Math.max(raw * 100, checked ? 1.5 : 0)}%` }} />
            </div>
          </div>
        </aside>

        <div className="scrim" hidden={!navOpen} onClick={() => setNavOpen(false)} />

        <main id="top">
          <header className="topbar">
            <button
              className="icon-btn"
              type="button"
              aria-expanded={navOpen}
              aria-controls="rail"
              onClick={() => setNavOpen((open) => !open)}
            >
              <span className="burger" aria-hidden="true" />
              <span className="sr">Open module index</span>
            </button>
            <label className="search">
              <span className="sr">Search the syllabus</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M16 16.5 20 20.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <input
                ref={searchRef}
                type="search"
                placeholder={page.searchPlaceholder}
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <kbd>/</kbd>
            </label>
            <p className="top-count" aria-live="polite">{q ? `${hits} hits` : `${total} topics`}</p>
          </header>

          <section className="hero">
            <div className="hero-copy">
              <p className="kicker">{page.kicker}</p>
              <h1>{page.title}</h1>
              <p className="lede">{page.lede}</p>
              <p className="objective">{page.objective}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={`#${page.startId}`} onClick={() => jumpTo(page.startId)}>{page.startLabel}</a>
                <a className="btn btn-ghost" href={`#${page.focusId}`} onClick={() => jumpTo(page.focusId)}>{page.focusLabel}</a>
              </div>
            </div>
            <aside className="progress-card" aria-label="Your study progress">
              <div className="ring-wrap">
                <svg className="ring" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" className="ring-track" />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    className="ring-value"
                    style={{ strokeDashoffset: RING * (1 - raw) }}
                  />
                </svg>
                <div className="ring-label">
                  <strong>{label}</strong>
                  <span>complete</span>
                </div>
              </div>
              <dl className="mini-stats">
                <div><dt>Modules</dt><dd>{syllabus.modules.length}</dd></div>
                <div><dt>Checked</dt><dd>{checked}</dd></div>
                <div><dt>Remaining</dt><dd>{total - checked}</dd></div>
              </dl>
              <button className="btn btn-primary btn-block" type="button" onClick={continueLearning}>{continueText}</button>
              <button className="text-btn" id="reset-btn" type="button" onClick={resetProgress}>Reset progress</button>
              <p className="save-note">This phone or computer keeps its own checks. Another device starts a separate track.</p>
            </aside>
          </section>

          <section className="panel outcomes" aria-labelledby="outcomes-title">
            <div className="panel-head">
              <h2 id="outcomes-title">How to use this syllabus</h2>
              <p>Study order for Banking and SSC</p>
            </div>
            <ul className="outcome-list">
              {syllabus.outcomes.map((item) => (
                <li key={item}><i aria-hidden="true">✓</i><span>{item}</span></li>
              ))}
            </ul>
          </section>

          {syllabus.comparison && <ComparisonTable comparison={syllabus.comparison} />}

          <section className="tracks" aria-label="Study tracks">
            <div className="track-row" role="tablist">
              {syllabus.tracks.map((item) => (
                <button
                  key={item.id}
                  className={`chip${track === item.id ? " is-on" : ""}`}
                  type="button"
                  role="tab"
                  aria-selected={track === item.id}
                  onClick={() => setTrack(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          <div className="toolbar">
            <p className="toolbar-title">{listTitle}</p>
            <div className="toolbar-actions">
              <button className="text-btn" type="button" onClick={() => setAll(true)}>Expand all</button>
              <button className="text-btn" type="button" onClick={() => setAll(false)}>Collapse all</button>
            </div>
          </div>

          <div id="modules" className="modules">
            {visibleModules.map((mod) => (
              <ModuleCard
                key={mod.id}
                mod={mod}
                query={q}
                done={done}
                open={Boolean(q) || openModules.has(mod.id)}
                openSections={openSections}
                onToggleModule={toggleModule}
                onToggleSection={toggleSection}
                onToggleDone={toggleDone}
              />
            ))}
          </div>
          <p className="empty" hidden={visibleModules.length !== 0}>
            No topics match that search. Try a chapter name or question type.
          </p>
          <footer className="foot">
            <p>{page.footer}</p>
            <p className="credit">Made by <strong>Divyanshu Tiwari</strong></p>
          </footer>
        </main>
      </div>
    </>
  );
}

function ComparisonTable({ comparison }) {
  return (
    <section className="panel comparison" aria-labelledby="comparison-title">
      <div className="panel-head">
        <h2 id="comparison-title">{comparison.title}</h2>
        <p>{comparison.note}</p>
      </div>
      <div className="comparison-wrap">
        <table>
          <thead>
            <tr>
              {comparison.columns.map((column) => <th key={column} scope="col">{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr key={row[0]}>
                <th scope="row">{row[0]}</th>
                {row.slice(1).map((cell, index) => (
                  <td key={`${row[0]}-${index}`}>
                    <span className={`priority priority-${cell.toLowerCase().replace(/\s+/g, "-")}`}>{cell}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ModuleCard({ mod, query, done, open, openSections, onToggleModule, onToggleSection, onToggleDone }) {
  const counts = moduleCounts(mod, done);
  const bar = counts.total ? (counts.done / counts.total) * 100 : 0;
  return (
    <article className={`module${open ? " is-open" : ""}`} id={mod.id}>
      <button className="module-head" type="button" aria-expanded={open} onClick={() => onToggleModule(mod.id)}>
        <span className="mod-num">{mod.num}</span>
        <span>
          <h3><Highlight text={mod.title} query={query} /></h3>
          <p className="module-meta">{mod.note} · {counts.total} topics</p>
        </span>
        <span className="module-side">
          <span className={`badge ${mod.priority}`}>{mod.priorityLabel}</span>
          <span className="mod-progress">{counts.done}/{counts.total}</span>
          <i className="chev" aria-hidden="true" />
        </span>
      </button>
      <div className="mod-bar" aria-hidden="true"><span style={{ width: `${bar}%` }} /></div>
      {open && (
        <div className="module-body">
          {mod.intro && <p className="intro"><Highlight text={mod.intro} query={query} /></p>}
          <div className="sections">
            {mod.sections.map((section, index) => {
              const id = `${mod.id}:${index}`;
              const sectionDone = section.items.filter((_, itemIndex) => done.has(itemKey(mod.id, `s${index}`, itemIndex))).length;
              const sectionOpen = Boolean(query) ? sectionText(section).includes(query) : openSections.has(id);
              return (
                <section className="section" key={section.code}>
                  <button className="section-toggle" type="button" aria-expanded={sectionOpen} onClick={() => onToggleSection(id)}>
                    <h4>
                      <i className="section-code">{section.code}</i>
                      <span><Highlight text={section.title} query={query} /></span>
                    </h4>
                    <span className="section-count">{sectionDone}/{section.items.length}</span>
                  </button>
                  {sectionOpen && (
                    <div className="topic-grid">
                      {section.items.map((item, itemIndex) => (
                        <CheckLabel
                          key={`${section.code}-${itemIndex}`}
                          className="topic"
                          itemKey={itemKey(mod.id, `s${index}`, itemIndex)}
                          label={item}
                          done={done}
                          query={query}
                          onToggle={onToggleDone}
                        />
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      )}
    </article>
  );
}

function CheckLabel({ className, itemKey: key, label, done, query, onToggle }) {
  const checked = done.has(key);
  return (
    <label className={`${className}${checked ? " is-done" : ""}`}>
      <input
        type="checkbox"
        data-key={key}
        checked={checked}
        aria-label={label}
        onChange={(event) => onToggle(key, event.target.checked)}
      />
      <span><Highlight text={label} query={query} /></span>
    </label>
  );
}
