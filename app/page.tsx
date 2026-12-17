import Landscape from '@/components/altitude/Landscape';
import Navigation from '@/components/altitude/Navigation';
import Projects from '@/components/altitude/Projects';
import { projects, skills } from '@/components/altitude/content';

export default function Home() {
  return (
    <>
      <Landscape />
      <a className="skip" href="#main">Skip to content</a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <section id="home" data-chapter="0" aria-labelledby="name">
          <p className="label intro">Generative AI &amp; ML Engineer</p>
          <h1 id="name">Aryan<br />Vaghasiya</h1>
          <div className="baseline">
            <a href="#projects" className="explore">
              <span aria-hidden="true">↓</span> Explore projects
            </a>
            <a href="#about" className="label next">01 / 06 <i aria-hidden="true" /> Scroll to explore</a>
          </div>
        </section>
        <section id="about" data-chapter="1" aria-labelledby="about-title">
          <p className="label">02 / About</p>
          <h2 id="about-title">I’m Aryan.</h2>
          <p className="lead">I build AI agents that search documents and query databases, and computer vision systems that recognize behavior in video.</p>
          <div id="education">
            <h3 className="label">Education</h3>
            <p>B.Tech in Information Technology · GTU</p>
            <p>C.K. Pithawala College of Engineering and Technology, Surat, Gujarat</p>
            <p>Graduated May 2026 · CGPA 8.86/10</p>
          </div>
        </section>
        <Projects />
        <section id="skills" data-chapter="3" aria-labelledby="skills-title">
          <p className="label">04 / Skills</p>
          <h2 id="skills-title">Skills in practice</h2>
          <dl className="stars">
            {skills.map(({ name, tools, focus, example }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{focus}
                  <ul className="tools">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
                  <a href={`#work-${example}`}>Explore {projects.find(p => p.slug === example)?.title} ↑</a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="experience" data-chapter="4" aria-labelledby="experience-title">
          <p className="label">05 / Experience</p>
          <h2 id="experience-title">The path so far</h2>
          <ol className="ridge">
            <li>
              <span className="label">June – August 2026 · Surat · Hybrid</span>
              <h3>iPangram</h3>
              <p>AI / Computer Vision &amp; GenAI Engineer Intern</p>
              <ul className="experience-list">
                <li><strong>Conversational agents.</strong> Built FastAPI and LangGraph agents with asynchronous Redis checkpoints, web search, model fallbacks and token limits.</li>
                <li><strong>Natural-language SQL.</strong> Used SQLAlchemy to turn business questions into queries that account for table relationships across a database.</li>
                <li><strong>Video analytics.</strong> Improved canine detection coverage from 20.0% to 60.6% by tuning YOLOv8 thresholds for difficult poses, including rolling and wrestling.</li>
              </ul>
              <a href="#work-canine">Explore Canine Vision AI ↑</a>
            </li>
            <li>
              <span className="label">January – March 2026 · Remote</span>
              <h3>FICE Education</h3>
              <p>AI/ML Engineer Intern</p>
              <ul className="experience-list">
                <li><strong>Predictive analytics.</strong> Developed machine learning models and automated reporting workflows connected to Power BI.</li>
                <li><strong>Cloud operations.</strong> Built and monitored containerized infrastructure on Microsoft Azure and automated machine learning workflows.</li>
              </ul>
            </li>
            <li>
              <span className="label">July 2025 · Virtual</span>
              <h3>Microsoft Corporation</h3>
              <p>Data &amp; AI Intern</p>
              <ul className="experience-list">
                <li><strong>Language processing.</strong> Built an NLP solution with Azure AI Language as part of the AI-3003 learning path.</li>
                <li><strong>Generative AI.</strong> Worked with models in Azure Machine Learning to automate text generation.</li>
                <li><strong>Analytics.</strong> Used Power BI to analyze raw data and present findings in the Microsoft Data &amp; AI Skills Internship program.</li>
              </ul>
            </li>
          </ol>
          <div className="training">
            <h3 className="label">Completed · 2025</h3>
            <p>Microsoft Data &amp; AI Skills Professional Internship</p>
            <p>Introduction to Power BI Analytics</p>
            <h3 className="label">Certifications in progress</h3>
            <p>Azure AI Fundamentals (AI-900)</p>
            <p>Microsoft Power BI Data Analyst Associate (PL-300)</p>
          </div>
        </section>
        <section id="contact" data-chapter="5" aria-labelledby="contact-title">
          <p className="label">06 / Contact</p>
          <h2 id="contact-title">Let’s talk.</h2>
          <p>I’m open to roles in generative AI, machine learning and computer vision.</p>
          <a className="email" href="mailto:aryanvaghasiya11@gmail.com">aryanvaghasiya11@gmail.com ↗</a>
          <footer className="baseline">
            <div className="outbound">
              <a href="https://linkedin.com/in/aryan-vaghasiya-68a3b01b6">LinkedIn</a>
              <a href="https://github.com/aryanvaghsiya11-a11y">GitHub</a>
              <a href="https://twitter.com/aryanvaghsiya">Twitter</a>
            </div>
            <a href="#home">Back to top ↑</a>
          </footer>
        </section>
      </main>
    </>
  );
}
