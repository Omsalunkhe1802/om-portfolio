import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import './style.css';
import { content as c } from './content.js';

const esc = (s) =>
  s.replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);
const list = (points) => `<ul>${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;

document.querySelector('#app').innerHTML = `
  <header class="nav">
    <a class="nav-name" href="#top">${esc(c.name)}</a>
    <nav aria-label="Sections">
      <a href="#projects">Projects</a>
      <a href="#experience">Experience</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="top">
      <h1>${c.name.split(' ').map((w) => `<span>${esc(w)}</span>`).join(' ')}</h1>
      <p class="role">${esc(c.role)}</p>
      <p class="intro">${esc(c.intro)}</p>
      <p class="actions">
        <a class="button" href="#projects">See projects</a>
        <a class="link" href="${esc(c.github)}" target="_blank" rel="noreferrer">GitHub</a>
      </p>
    </section>

    <section class="about" id="about">
      <h2 class="sr-only">About</h2>
      ${c.about.map((p) => `<p>${esc(p)}</p>`).join('')}
    </section>

    <section id="projects">
      <h2>Projects</h2>
      ${c.projects
        .map(
          (p) => `
        <article class="project">
          <div class="project-head">
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.subtitle)}</p>
          </div>
          <div class="project-body">
            ${
              p.figures
                ? `<dl class="figures">${p.figures
                    .map(([n, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(n)}</dd></div>`)
                    .join('')}</dl>`
                : ''
            }
            ${list(p.points)}
            <p class="tech">${esc(p.tech)}</p>
          </div>
        </article>`,
        )
        .join('')}
    </section>

    <section id="experience">
      <h2>Experience</h2>
      ${c.experience
        .map(
          (j) => `
        <article class="job">
          <div>
            <h3>${esc(j.role)}</h3>
            <p>${esc(j.place)}</p>
            <p class="dates">${esc(j.dates)}</p>
          </div>
          ${list(j.points)}
        </article>`,
        )
        .join('')}
    </section>

    <section id="skills">
      <h2>Skills</h2>
      <dl class="skills">
        ${c.skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
    </section>

    <section class="learning" id="education">
      <div>
        <h2>Education</h2>
        <h3>${esc(c.education.degree)}</h3>
        <p>${esc(c.education.place)}</p>
        <p class="dates">${esc(c.education.dates)}</p>
        <p>${esc(c.education.note)}</p>
      </div>
      <div>
        <h2>Certifications</h2>
        <ul class="plain">${c.certifications.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
    </section>

    <section class="contact" id="contact">
      <h2>Get in touch</h2>
      <a class="mail" href="mailto:${esc(c.email)}">${esc(c.email)}</a>
      <p>
        <a class="link" href="${esc(c.github)}" target="_blank" rel="noreferrer">GitHub</a>
      </p>
    </section>
  </main>`;

// The page content was just created, so honour a #section in the address now.
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();

// The 3D background is decoration: the page must work without it.
import('./scene.js')
  .then(({ startScene }) => startScene(document.querySelector('#scene')))
  .catch((err) => console.warn('3D background unavailable:', err));
