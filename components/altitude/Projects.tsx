'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { projects } from './content';

function Description({ project }: { project: typeof projects[number] }) {
  return (
    <div className="description">
      <p>{project.description}</p>
      <p className="method">{project.approach}</p>
      <ul className="tools" aria-label="Technologies">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
      {project.github && (
        <div className="outbound">
          {project.deploy && <a href={project.deploy}>{project.deploy.includes('huggingface.co') ? 'Hugging Face Space' : 'View site'} ↗</a>}
          <a href={project.github}>GitHub ↗</a>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    function openExample() {
      const index = projects.findIndex(p => location.hash === `#work-${p.slug}`);
      if (index < 0) return;
      const element = document.getElementById(`work-${projects[index].slug}`);
      if (element instanceof HTMLDetailsElement) element.open = true;
      else {
        setSelected(index);
        window.dispatchEvent(new CustomEvent('altitude:project', { detail: index }));
      }
      requestAnimationFrame(() => element?.scrollIntoView({ block: 'start', behavior: 'instant' }));
    }
    openExample();
    window.addEventListener('hashchange', openExample);
    return () => window.removeEventListener('hashchange', openExample);
  }, []);
  function choose(index: number, button: HTMLButtonElement) {
    // Measure the expanded article only after the previous panel has collapsed.
    flushSync(() => setSelected(index));
    button.closest('article')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    window.dispatchEvent(new CustomEvent('altitude:project', { detail: index }));
  }

  return (
    <section id="projects" data-chapter="2" aria-labelledby="work-title">
      <p className="label">03 / Projects</p>
      <h2 id="work-title">Selected work</h2>
      <div className="featured">
        {projects.slice(0, 3).map((project, index) => (
          <article id={`work-${project.slug}`} key={project.slug} data-project={index}>
            <h3><button type="button" aria-expanded={selected === index} aria-controls={`project-${index}`} onClick={event => choose(index, event.currentTarget)}>
              <span className="beacon" aria-hidden="true" />{project.title}
            </button></h3>
            <div id={`project-${index}`} className="panel">
              <p className="label">{project.category}</p>
              <Description project={project} />
            </div>
          </article>
        ))}
      </div>
      <div className="archive">
        <h3 className="label">More projects / {projects.length - 3}</h3>
        {projects.slice(3).map((project, index) => (
          <details id={`work-${project.slug}`} data-project={index + 3} key={project.slug}>
            <summary>{project.title}<span>{project.category}</span></summary>
            <Description project={project} />
          </details>
        ))}
      </div>
    </section>
  );
}
