import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Check,
  Download,
  CodeXml,
  ContactRound,
  Sparkles,
} from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";
import { DigitalTwinChat } from "@/components/DigitalTwinChat";

const experience = [
  {
    years: "2025 — NOW",
    company: "Wipro · Visa Inc.",
    role: "Software Development Engineer",
    location: "Austin, TX",
    summary:
      "Architecting enterprise AI workflows that turn fragmented knowledge into reliable, context-aware answers and content.",
    details: [
      "Hybrid RAG pipelines across vector search, graph retrieval, embeddings, and enterprise content",
      "End-to-end ownership across Next.js, FastAPI, PostgreSQL, REST APIs, Azure, and production support",
      "Integrated SharePoint and Visa’s internal agentic RAG services for intelligent document workflows",
    ],
    accent: true,
  },
  {
    years: "2023 — 2025",
    company: "ERP Initiatives Group · Assurant",
    role: "Software Developer",
    location: "United States",
    summary:
      "Shipped and hardened product experiences for a leading automotive sales solutions platform.",
    details: [
      "Built customer-facing features with React, Redux, and Redux-Thunk",
      "Raised code quality through best practices, reviews, and focused performance work",
    ],
  },
  {
    years: "2020 — 2023",
    company: "Devaki Technologies · Roku TV",
    role: "Senior Software Engineer",
    location: "Hyderabad, India",
    summary:
      "Led frontend performance and quality improvements across high-traffic entertainment experiences.",
    details: [
      "Reduced bounce rate 30% through latency tuning, debouncing, and custom React hooks",
      "Raised test coverage to 90%, contributing to 45% fewer production bugs",
      "Built REST APIs and protected services with Passport.js security protocols",
    ],
  },
  {
    years: "2017 — 2019",
    company: "ZeroTouch",
    role: "Senior Software Engineer",
    location: "Hyderabad, India",
    summary:
      "Delivered full-stack Java systems across the entire software development lifecycle.",
    details: [
      "Spring MVC, Hibernate, JPA, SOAP services, and data access architecture",
      "JUnit testing, Maven delivery workflows, and production deployments",
    ],
  },
  {
    years: "2015 — 2017",
    company: "Star Health Insurance",
    role: "Software Developer",
    location: "Hyderabad, India",
    summary:
      "Translated insurance operations into dependable enterprise applications and data models.",
    details: [
      "ASP.NET, C#, JavaScript, jQuery, SQL Server, and XML integrations",
      "Requirements, UML, object-oriented design, and iterative Agile delivery",
    ],
  },
  {
    years: "2010 — 2015",
    company: "Keshav Memorial Institute of Technology",
    role: "Assistant Professor",
    location: "Hyderabad, India",
    summary:
      "Built the teaching foundation that still shapes how complex technical ideas become clear, useful systems.",
    details: [
      "Taught operating systems, databases, Java, data structures, HCI, and software design",
      "Guided students across both theory and hands-on computer science labs",
    ],
  },
];

const capabilities = [
  ["01", "AI Systems", "RAG architecture, embeddings, vector + graph search, prompt engineering, LangChain, LangGraph"],
  ["02", "Product Engineering", "React, Next.js, Node.js, FastAPI, REST APIs, PostgreSQL, accessible design systems"],
  ["03", "Production Delivery", "Azure deployment, testing strategy, Playwright automation, observability, support"],
];

const work = [
  {
    index: "01",
    tag: "ENTERPRISE AI",
    title: "Knowledge, made operational.",
    description:
      "An enterprise RFP automation platform using hybrid retrieval, semantic embeddings, graph search, and agentic document ingestion.",
    stack: "NEXT.JS · FASTAPI · NEO4J · POSTGRESQL · AZURE",
  },
  {
    index: "02",
    tag: "PRODUCT PERFORMANCE",
    title: "Speed that changes behavior.",
    description:
      "A performance program that cut bounce rate by 30% while building a more testable, resilient React experience.",
    stack: "REACT · JEST · RTL · REST APIS",
  },
  {
    index: "03",
    tag: "NEXT CASE STUDY",
    title: "The portfolio is still shipping.",
    description:
      "A reserved space for the next system, experiment, or outcome worth documenting. The best work is always the next one.",
    stack: "CASE STUDY INCOMING",
  },
];

export default function Home() {
  return (
    <main>
      <SiteNav />

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="noise" aria-hidden="true" />
        <div className="hero-top container">
          <p className="eyebrow"><span className="pulse" /> AI ENGINEER · SENIOR SOFTWARE ENGINEER</p>
          <p className="hero-code">RA / 001</p>
        </div>
        <div className="hero-body container">
          <div className="hero-copy">
            <h1>
              Engineering intelligence<br />{" "}
              into products <em>that ship.</em>
            </h1>
            <p className="hero-intro">
              I’m Ruquia Alam. I build production Generative AI systems and full-stack products—connecting ambitious ideas to dependable enterprise execution.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                See selected work <ArrowDown size={16} />
              </a>
              <a className="button button-quiet" href="/Profile.pdf" target="_blank">
                Download profile <Download size={15} />
              </a>
            </div>
          </div>

          <aside className="signal-card" aria-label="Professional snapshot">
            <div className="signal-head">
              <span>PROFILE_SIGNAL</span>
              <span className="live">● LIVE</span>
            </div>
            <div className="orbital" aria-hidden="true">
              <div className="orbital-core"><Sparkles size={24} /></div>
              <span className="orbit-dot dot-one" />
              <span className="orbit-dot dot-two" />
            </div>
            <div className="signal-stats">
              <div><strong>10+</strong><span>years building</span></div>
              <div><strong>06</strong><span>career chapters</span></div>
              <div><strong>E2E</strong><span>product ownership</span></div>
            </div>
            <p>Current focus <span>Production GenAI</span></p>
          </aside>
        </div>
        <div className="ticker" aria-label="Core technologies">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <div className="ticker-set" key={index} aria-hidden={index === 1}>
                <span>RAG SYSTEMS</span><i>✦</i><span>NEXT.JS</span><i>✦</i><span>FASTAPI</span><i>✦</i><span>NEO4J</span><i>✦</i><span>AZURE</span><i>✦</i><span>LANGGRAPH</span><i>✦</i>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="container">
          <Reveal className="section-label"><span>01</span><p>ABOUT / OPERATING SYSTEM</p></Reveal>
          <div className="about-grid">
            <Reveal>
              <h2>I work where <span>intelligence, interface,</span> and infrastructure meet.</h2>
            </Reveal>
            <Reveal className="about-copy" delay={100}>
              <p>
                Over the last decade, I’ve moved across the full technology stack—from enterprise backend systems to high-performance product interfaces, and now to AI systems that reason over complex knowledge.
              </p>
              <p>
                My advantage is range with rigor. I can shape an AI architecture, build the APIs and experience around it, and stay close through testing, cloud deployment, and production support.
              </p>
              <a className="text-link" href="https://www.linkedin.com/in/alam-ruquia-full-stack-dev" target="_blank" rel="noreferrer">
                Read the full story on LinkedIn <ArrowUpRight size={16} />
              </a>
            </Reveal>
          </div>

          <div className="principles">
            {[
              ["BUILD FOR REALITY", "Production constraints are design inputs—not an afterthought."],
              ["OWN THE WHOLE PATH", "The best systems connect model, product, platform, and people."],
              ["STAY CURIOUS", "Currently going deeper on LangGraph, LangChain, and agentic workflows."],
            ].map(([title, copy], i) => (
              <Reveal className="principle" delay={i * 80} key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="capabilities section">
        <div className="container">
          <Reveal className="section-label section-label-light"><span>02</span><p>CAPABILITY / RANGE</p></Reveal>
          <Reveal><h2 className="display-heading">Built across the stack.<br /><em>Focused on the outcome.</em></h2></Reveal>
          <div className="capability-list">
            {capabilities.map(([index, title, copy], i) => (
              <Reveal className="capability" delay={i * 70} key={title}>
                <span className="capability-index">{index}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <Braces className="capability-icon" size={24} strokeWidth={1.5} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="container">
          <Reveal className="section-label"><span>03</span><p>SELECTED / WORK</p></Reveal>
          <div className="work-heading-row">
            <Reveal><h2>Proof, not promises.</h2></Reveal>
            <Reveal><p>Selected outcomes from enterprise AI and product engineering. Detailed case studies are being prepared for future release.</p></Reveal>
          </div>
          <div className="work-grid">
            {work.map((item, i) => (
              <Reveal className={`project-card project-${i + 1}`} delay={i * 90} key={item.index}>
                <div className="project-meta"><span>{item.index}</span><span>{item.tag}</span></div>
                <div className="project-visual" aria-hidden="true">
                  <div className="visual-lines" />
                  <span className="visual-code">{i === 0 ? "RAG//KNOWLEDGE" : i === 1 ? "PX//VELOCITY" : "NEXT//UNKNOWN"}</span>
                  <div className="visual-mark">{i === 0 ? "AI" : i === 1 ? "30%" : "+"}</div>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="project-stack">{item.stack}</div>
              </Reveal>
            ))}
          </div>
          <Reveal className="archive-callout">
            <div>
              <span>EXISTING PORTFOLIO ARCHIVE</span>
              <p>Earlier work, experiments, and project context live here.</p>
            </div>
            <a href="https://alam-ruquia-portfolio.netlify.app" target="_blank" rel="noreferrer">
              Visit portfolio <ArrowUpRight size={20} />
            </a>
          </Reveal>
        </div>
      </section>

      <section className="journey section" id="journey">
        <div className="container">
          <Reveal className="section-label section-label-light"><span>04</span><p>CAREER / JOURNEY</p></Reveal>
          <div className="journey-intro">
            <Reveal><h2>From teaching systems<br />to building <em>intelligent ones.</em></h2></Reveal>
            <Reveal><p>Six chapters. One continuous practice: making complex technology useful.</p></Reveal>
          </div>
          <div className="timeline">
            {experience.map((item, i) => (
              <Reveal className={`timeline-item ${item.accent ? "current" : ""}`} delay={(i % 3) * 60} key={item.company}>
                <div className="timeline-rail"><span>{item.years}</span><i /></div>
                <div className="timeline-main">
                  <p className="timeline-company">{item.company}</p>
                  <h3>{item.role}</h3>
                  <p className="timeline-summary">{item.summary}</p>
                  <ul>{item.details.map((detail) => <li key={detail}><Check size={14} />{detail}</li>)}</ul>
                </div>
                <p className="timeline-location">{item.location}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="impact section">
        <div className="container impact-grid">
          <Reveal className="impact-copy">
            <span className="kicker">MEASURABLE BY DESIGN</span>
            <h2>Quality has<br />a signal.</h2>
            <p>I care about the numbers behind the experience—because engineering quality should be visible in customer behavior and production reliability.</p>
          </Reveal>
          <div className="metrics">
            <Reveal className="metric"><strong>30<span>%</span></strong><p>lower bounce rate through React performance work</p></Reveal>
            <Reveal className="metric" delay={80}><strong>90<span>%</span></strong><p>unit test coverage achieved with Jest and RTL</p></Reveal>
            <Reveal className="metric" delay={160}><strong>45<span>%</span></strong><p>fewer production bugs after quality improvements</p></Reveal>
          </div>
        </div>
      </section>

      <section className="credentials section" id="credentials">
        <div className="container">
          <Reveal className="section-label"><span>05</span><p>LEARNING / CREDENTIALS</p></Reveal>
          <div className="credential-grid">
            <Reveal className="education-block">
              <p className="kicker">EDUCATION</p>
              <h2>Strong foundations.<br />Constant evolution.</h2>
              <div className="degree">
                <span>2010</span>
                <div><h3>M.Tech, Computer Science</h3><p>Jawaharlal Nehru Technological University</p></div>
              </div>
              <div className="degree">
                <span>2007</span>
                <div><h3>B.Tech, Electrical & Electronics Engineering</h3><p>Jawaharlal Nehru Technological University</p></div>
              </div>
            </Reveal>
            <Reveal className="cert-block" delay={100}>
              <p className="kicker">RECENT CERTIFICATIONS</p>
              {[
                "MCP Masterclass · Complete Guide to MCP in Python",
                "Web Automation with Playwright and JavaScript",
                "Dynamics Copilot L1",
                "React.js Basic Certificate",
                "JavaScript Basic",
              ].map((cert, i) => <div className="cert" key={cert}><span>0{i + 1}</span><p>{cert}</p></div>)}
            </Reveal>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-grid" aria-hidden="true" />
        <div className="container footer-inner">
          <Reveal>
            <p className="eyebrow"><span className="pulse" /> OPEN TO AI ENGINEERING & GENERATIVE AI ROLES</p>
            <h2>Let’s build the thing<br /><em>that actually ships.</em></h2>
          </Reveal>
          <Reveal className="footer-links" delay={100}>
            <a href="https://www.linkedin.com/in/alam-ruquia-full-stack-dev" target="_blank" rel="noreferrer"><ContactRound size={18} /> LinkedIn <ArrowUpRight size={16} /></a>
            <a href="https://github.com/RuquiaAlam" target="_blank" rel="noreferrer"><CodeXml size={18} /> GitHub <ArrowUpRight size={16} /></a>
            <a href="https://alam-ruquia-portfolio.netlify.app" target="_blank" rel="noreferrer"><Sparkles size={18} /> Portfolio <ArrowUpRight size={16} /></a>
          </Reveal>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} RUQUIA ALAM</p>
          <p>DESIGNED FOR WHAT’S NEXT</p>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
      <DigitalTwinChat />
    </main>
  );
}
