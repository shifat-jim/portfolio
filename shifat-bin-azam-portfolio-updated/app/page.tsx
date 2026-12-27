import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Code2, BrainCircuit, Layers3, ExternalLink, Download, Sparkles,
  Terminal, GraduationCap, Menu
} from "lucide-react";

const skills = [
  { title: "Programming", items: ["C", "C++", "Python", "JavaScript"] },
  { title: "Web development", items: ["React", "Django", "HTML", "CSS"] },
  { title: "Tools & workflow", items: ["Git", "GitHub", "VS Code", "Google Colab"] },
  { title: "Interests", items: ["AI / VLMs", "Software engineering", "Computer vision"] }
];

const projects = [
  {
    number: "01", name: "EcoSafe-VLM", type: "Research · Vision-language AI",
    description: "Researching a carbon-aware safety framework for vision-language models, exploring the balance between inference efficiency and reliable visual understanding.",
    tags: ["Python", "Vision-Language Models", "AI Research"],
    link: "https://github.com/",
    note: "Research project"
  },
  {
    number: "02", name: "EasyMove", type: "Product · Mobility",
    description: "A ride-sharing application concept focused on connecting riders and drivers through trip discovery, wallet features, driver tools and safety-oriented workflows.",
    tags: ["Flutter", "Firebase", "OpenStreetMap"],
    link: "https://github.com/",
    note: "Application project"
  },
  {
    number: "03", name: "E-Tail / Web application", type: "Development · Web",
    description: "A web application project demonstrating full-stack development practice. Explore the source repository for implementation details.",
    tags: ["Web development", "GitHub"],
    link: "https://github.com/shifat-jim/eitailast",
    note: "Source available"
  },
  {
    number: "04", name: "Application project", type: "Development · Software",
    description: "A software project from my development portfolio. Visit the repository to review the code and project structure.",
    tags: ["Software development", "GitHub"],
    link: "https://github.com/Nusrat-JM/app",
    note: "Source available"
  }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
}

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#home"><span className="brand-mark">S.</span><span>SHIFAT<span className="brand-muted"> / PORTFOLIO</span></span></a>
        <div className="nav-links">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="mailto:shifatjim246@gmail.com">Let’s talk <ArrowUpRight size={15}/></a>
      </nav>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES <span className="availability-line" /></div>
          <p className="eyebrow">HELLO, I’M SHIFAT BIN AZAM</p>
          <h1>Building digital<br/>experiences with <span>purpose.</span></h1>
          <p className="hero-description">Computer Science undergraduate, developer, and AI research enthusiast. I enjoy turning complex ideas into useful, thoughtfully engineered products.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href="#contact">Get in touch <ArrowDownRight size={17}/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/> Bangladesh</span><span className="meta-divider">/</span><span><Code2 size={14}/> Software Development & AI</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract portfolio graphic">
          <div className="art-grid" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="core"><span>SB</span><i /></div>
          <div className="float-card card-top"><span className="tiny-dot" /> SOFTWARE ENGINEERING</div>
          <div className="float-card card-bottom"><BrainCircuit size={16}/><span>Curious by design.<br/><b>Driven to build.</b></span></div>
          <div className="art-index">01 — 04<br/>SELECTED WORK</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span>01 / INTRODUCTION</span></div>
      </section>

      <section className="about section shell" id="about">
        <div className="section-head"><SectionLabel>01 / ABOUT ME</SectionLabel><span className="section-aside">A little context</span></div>
        <div className="about-grid">
          <h2>Curiosity first.<br/><span>Craft always.</span></h2>
          <div className="about-text">
            <p>I’m a Computer Science and Engineering undergraduate at <strong>United International University</strong>, Bangladesh. I’m interested in building practical software and understanding the systems behind it.</p>
            <p>My work spans application development, web technologies, and research into vision-language models. I value clear thinking, continuous learning, and solutions that are useful beyond the screen.</p>
            <div className="education"><div className="edu-icon"><GraduationCap size={19}/></div><div><b>BSc in Computer Science & Engineering</b><span>United International University · In progress</span></div></div>
          </div>
        </div>
      </section>

      <section className="skills section shell" id="skills">
        <div className="section-head"><SectionLabel>02 / TOOLKIT</SectionLabel><span className="section-aside">Technologies I work with</span></div>
        <div className="skills-intro"><h2>Tools for turning<br/><span>ideas into reality.</span></h2><p>I’m continuously expanding my toolkit through coursework, personal projects and research.</p></div>
        <div className="skill-grid">
          {skills.map((group, i) => <div className="skill-card" key={group.title}><span className="skill-number">0{i+1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}
        </div>
      </section>

      <section className="projects section shell" id="projects">
        <div className="section-head"><SectionLabel>03 / SELECTED WORK</SectionLabel><span className="section-aside">Ideas made tangible</span></div>
        <div className="projects-heading"><h2>Some things I’ve<br/><span>worked on.</span></h2><p>A selection of development and research work. Project descriptions are intentionally concise; repositories contain implementation details.</p></div>
        <div className="project-list">
          {projects.map(project => <article className="project" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div className="project-main"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            <div className="project-link"><span>{project.note}</span><a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}><ArrowUpRight size={21}/></a></div>
          </article>)}
        </div>
        <a className="text-link" href="https://github.com/shifat-jim" target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={16}/></a>
      </section>

      <section className="approach section shell">
        <div className="section-head"><SectionLabel>04 / HOW I THINK</SectionLabel><span className="section-aside">Beyond the code</span></div>
        <div className="approach-grid">
          <div><Terminal size={22}/><h3>Think in systems</h3><p>I like understanding how components connect, not just making individual features work.</p></div>
          <div><Layers3 size={22}/><h3>Build with intention</h3><p>I aim for readable, maintainable solutions and a clear user experience.</p></div>
          <div><Sparkles size={22}/><h3>Keep exploring</h3><p>Research and experimentation help me challenge assumptions and learn faster.</p></div>
        </div>
      </section>

      <section className="contact section shell" id="contact">
        <div className="section-head"><SectionLabel>05 / CONTACT</SectionLabel><span className="section-aside">The next conversation starts here</span></div>
        <div className="contact-panel"><div><p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p><h2>Let’s make<br/><span>something meaningful.</span></h2></div><a className="contact-arrow" href="mailto:shifatjim246@gmail.com"><ArrowUpRight size={34}/></a></div>
        <div className="contact-bottom"><p>I’m open to internships, entry-level opportunities, collaborations and interesting conversations.</p><div className="socials"><a href="https://github.com/shifat-jim" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={12}/></a><a href="https://www.linkedin.com/in/shifat-jim-45b713457" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={12}/></a><a href="mailto:shifatjim246@gmail.com"><Mail size={17}/> Email <ExternalLink size={12}/></a></div></div>
      </section>

      <footer className="footer shell"><a className="brand" href="#home"><span className="brand-mark">S.</span><span>SHIFAT<span className="brand-muted"> / PORTFOLIO</span></span></a><span>DESIGNED & BUILT WITH INTENTION</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} SHIFAT BIN AZAM</span></footer>
    </main>
  );
}
