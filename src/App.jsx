import { useState } from 'react';
import Diagram from './Diagram';
import Race from './Race';
import { me, work, alsoBuilt, outside, school } from './data';

function Project({ p }) {
  const [active, setActive] = useState(null);
  return (
    <article className="project" id={p.id}>
      <header className="p-head">
        <h3>{p.name}</h3>
        <p className="p-meta">
          <span>{p.year}</span>
          <span>{p.stack}</span>
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
        </p>
      </header>
      <div className="p-grid">
        <div className="p-text">
          <p className="what">{p.what}</p>
          <ul>
            {p.did.map((d) => (
              <li
                key={d.text}
                className={active === d.node ? 'on' : ''}
                onMouseEnter={() => setActive(d.node)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(d.node)}
                onBlur={() => setActive(null)}
                tabIndex={0}
              >
                {d.text}
              </li>
            ))}
          </ul>
          <p className="proof">{p.proof}</p>
        </div>
        <Diagram p={p} hover={active} />
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="top">
        <a className="mark" href="#">Vaishnav Sreekumar</a>
        <nav aria-label="Sections">
          <a href="#work">Projects</a>
          <a href="#elsewhere">Elsewhere</a>
          <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`mailto:${me.email}`}>Email</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>I build backend systems, then try to break them.</h1>
          <div className="hero-side">
            <p>
              I'm Vaishnav, a computer science student at VIT Bhopal. I like the parts nobody sees:
              prices that have to be exact to the last digit, workers that must never do the same job
              twice, access rules that keep one customer out of another's data.
            </p>
            <p>Every diagram below runs. Watch where each system broke and how I fixed it.</p>
          </div>
          <Race />
          <ol className="index" aria-label="Projects on this page">
            {work.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>
                  <span className="i-name">{p.name}</span>
                  <span className="i-what">{p.what.split('.')[0]}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" className="work" aria-label="Projects">
          {work.map((p) => <Project key={p.id} p={p} />)}
        </section>

        <section className="also" aria-labelledby="also-h">
          <h2 id="also-h">Also on my GitHub</h2>
          <div className="also-grid">
            {alsoBuilt.map((a) => (
              <a className="also-item" key={a.name} href={a.href} target="_blank" rel="noreferrer">
                <span className="a-name">{a.name}</span>
                <span className="a-note">{a.note}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="elsewhere" className="elsewhere" aria-labelledby="else-h">
          <h2 id="else-h">Outside my own repos</h2>
          <div className="else-grid">
            {outside.map((o) => (
              <div className="else-item" key={o.title}>
                <p className="kicker">{o.kicker}</p>
                <h3>{o.href ? <a href={o.href} target="_blank" rel="noreferrer">{o.title}</a> : o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="foot">
        <p className="foot-line">Building something that has to hold up?</p>
        <a className="foot-mail" href={`mailto:${me.email}`}>{me.email}</a>
        <p className="foot-links">
          <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={me.blog} target="_blank" rel="noreferrer">Blog</a>
        </p>
        <p className="school">{school}</p>
      </footer>
    </>
  );
}
