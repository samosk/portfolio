import { useState } from "react";
import './App.css';

const sections = [
  {
    id: "origin",
    label: "ORIGIN STORY",
    tag: "// CHAPTER 01",
    paragraphs: [
      <>Men vad hände innan Universitetet? Gick skolan som de flesta andra, med inget särskilt mål för min framtid förutom att bli klar med att sitta i skolbänken.</>,
      <>Högstadiet började och jag fick intresse för <span className="highlight">datorer och spel</span>, något som ändrade mycket gällande den media jag konsumerade.</>,
      <>Gick från att titta och spela fotboll till att sitta uppe sena kvällar, till mina föräldrars missnöje.</>,
      <>Från detta intresse fick jag höra en del om programmering och den mer praktiska sidan av den teknik jag satt med timme in – timme ut.</>,
      <>Samtidigt som jag gick högstadiet hade min storebror börjat gymnasiet, på <span className="highlight">teknikprogrammet</span>. Som det småsyskon jag är var jag nyfiken vad brorsan höll på med, vilket visade sig vara något coolt.</>,
    ],
  },
  {
    id: "gymnasium",
    label: "GYMNASIUM ARC",
    tag: "// CHAPTER 02",
    paragraphs: [
      <>Vad som kändes som ett väldigt kort tag senare skulle jag själv välja inför gymnasiet, och nu kändes det väldigt stora valet självklart.</>,
      <>Jag hade mitt sikte på <span className="highlight">Teknikprogrammet på MajaBeskow Gymnasiet i Umeå</span>, det nyaste (och närmaste) gymnasiet i stan.</>,
      <>Väl på gymnasiet träffade jag mycket skönt folk, men också några lärare som var något litet extra. Min programmeringslärare <span className="highlight">William</span> lärde ut webbteknik och webbserverprogrammering i 2:an, respektive 3:an.</>,
      <>Här kände jag mig hemma – att få programmera saker som man kunde se visuellt direkt efter kompilering. <span className="highlight">VILKEN GREJ!!</span></>,
      <>Jag, som den galna gymnasie-tvåan som jag var fick snabbt fästet på <span className="highlight">ID</span> och har sedan dess fastnat vid iden att kunna jobba med design samtidigt som programmering.</>,
    ],
  },
  {
    id: "university",
    label: "UNIVERSITY QUEST",
    tag: "// CHAPTER 03",
    paragraphs: [
      <>Nu har jag gått över hälften av min tänkta tid här, och det har gått på tok för fort.</>,
      <>Stundvis tufft såklart, men med en klass som denna i kombination med stöd av familj och vänner har allt rullat på ganska smidigt.</>,
      <>Nu ska man börja planera för framtiden på riktigt – tankar om jobb och allt annat som hör till finns konstant i bakgrunden.</>,
      <>Men vet jag egentligen vad jag vill göra i framtiden? <span className="highlight">Nja, egentligen inte.</span> Det jag vet nu är att jag vill hjälpa till att göra webben och andra gränssnitt bättre utifrån ett användarperspektiv.</>,
      <>Det är egentligen hela syftet med denna hemsida – att ge en liten inblick i hur jag är som person, inte hur jag presterar som student.</>,
    ],
  },
];

const stats = [
  { label: "PROGRAM",    value: "ID" },
  { label: "ORT",     value: "UMEÅ"      },
  { label: "PROGRESS", value: "3/5 ÅR"       },
  { label: "ROLL",     value: "UX/DEV"    },
];

export default function App() {
  const [activeNav, setActiveNav] = useState("origin");

  const activeSection = sections.find((s) => s.id === activeNav);

  return (
    <div className="root">

      <header className="header">
        <div className="header-inner">
          <h1 className="name">
            SAMUEL OSKARSSON
          </h1>
          <p className="subtitle">ID-STUDENT · UMU · 2026</p>
          <div className="level-bar">
            <span className="level-label">LV.3</span>
            <div className="xp-bar-outer">
              <div className="xp-bar-inner" />
            </div>
            <span className="level-label">XP 63%</span>
          </div>
        </div>
      </header>

      <nav className="nav">
        {sections.map((s) => (
          <button
            key={s.id}
            className={`nav-btn ${activeNav === s.id ? "nav-btn--active" : ""}`}
            onClick={() => setActiveNav(s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      <main className="main">
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <span className="stat-label">{s.label}</span>
              <span className="stat-value">{s.value}</span>
            </div>
          ))}
        </div>

        <div className="pixel-divider" />

        {activeSection && (
          <div key={activeSection.id} className="section-box section-enter">
            <span className="section-tag">{activeSection.tag}</span>
            {activeSection.paragraphs.map((p, i) => (
              <p key={i} className="paragraph">{p}</p>
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        © 2026 SAMUEL OSKARSSON · MADE WITH REACT + LOTS OF CAFFEINE
      </footer>
    </div>
  );
}