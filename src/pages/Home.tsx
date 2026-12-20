import { motion } from 'motion/react'
import { ArrowRight, Award, Code2, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { backendSkills, databaseSkills, frontendSkills, toolSkills } from '../data/portfolio'

const Reveal = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }}>
    {children}
  </motion.div>
)

export default function Home() {
  const skillGroups = [['Frontend', frontendSkills, 'violet'], ['Backend', backendSkills, 'blue'], ['Databases', databaseSkills, 'pink'], ['Tools & AI', toolSkills, 'cyan']] as const
  return (
    <>
      <section className="hero-section">
        <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="availability"><span />Available for opportunities</div>
            <p className="eyebrow">Hi, I'm</p>
            <h1>Vamshidhar<br /><span>Dawoor</span></h1>
            <h2>Full-Stack Developer</h2>
            <p className="hero-description">I design and deliver scalable web applications and AI-powered solutions with React, Vue, Node.js, Java, and Spring Boot.</p>
            <div className="hero-actions"><Link className="button button-primary" to="/projects">View Projects <ArrowRight size={18} /></Link><Link className="button button-outline" to="/contact">Get in Touch</Link></div>
            <div className="hero-meta"><span><MapPin size={16} />Hyderabad, India</span><span><Mail size={16} />vamshidhardawoor644@gmail.com</span></div>
          </motion.div>
          <motion.div className="workspace-art" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="art-ring ring-one" /><div className="art-ring ring-two" />
            <div className="browser-window"><div className="browser-bar"><i /><i /><i /><span /></div><div className="code-area"><div className="code-lines"><b /><b /><b /><b /><b /></div><div className="terminal"><span>~/portfolio</span><p><em>&gt;</em> building something great<span className="cursor" /></p></div></div></div>
            <div className="float-card card-react"><Code2 />React</div>
            <div className="float-card card-java"><Code2 />Java</div>
            <div className="float-card card-award"><Award />Extra Mile</div>
          </motion.div>
        </div>
      </section>

      <section className="stats-strip"><div className="container stats-grid">
        {[['3+', 'Years Experience'], ['Full-Stack', 'Development'], ['2×', 'Extra Mile Awards'], ['Enterprise', 'Solutions']].map(([value, label]) => <div className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </div></section>

      <section className="section" id="about"><div className="container"><Reveal><div className="section-heading"><span>01 / About</span><h2>Engineering with purpose.</h2></div></Reveal>
        <div className="about-grid"><Reveal className="about-copy"><p className="lead">Full-Stack Developer with 3+ years of experience designing and delivering scalable web applications.</p><p>I work across React, Vue/Nuxt, Node.js, Java, and Spring Boot to build enterprise applications, REST APIs, microservices, authentication flows, CI/CD pipelines, and AI-powered solutions.</p><p>Previously, I contributed to enterprise projects for Johnson & Johnson and Maritz at Perficient India.</p><Link className="text-link" to="/experience">Explore my journey <ArrowRight size={17} /></Link></Reveal>
          <Reveal className="about-visual"><div className="portrait-card"><div className="portrait-grid" /><div className="portrait-code">&lt;/&gt;</div><div className="portrait-status"><span />Open to collaboration</div></div></Reveal></div>
      </div></section>

      <section className="section skills-section"><div className="container"><Reveal><div className="section-heading"><span>02 / Toolkit</span><h2>Technologies I work with.</h2></div></Reveal><div className="skills-grid">{skillGroups.map(([title, skills, tone]) => <Reveal key={title}><div className={`skill-card tone-${tone}`}><h3>{title}</h3><div>{skills.map(skill => <span key={skill}>{skill}</span>)}</div></div></Reveal>)}</div></div></section>

      <section className="section"><div className="container"><Reveal><div className="section-heading"><span>03 / Highlights</span><h2>A track record of impact.</h2></div></Reveal><div className="highlights-grid">
        {[['01', 'Extra Mile Awards', 'Recognized consecutively in Q1 and Q2 2025 for delivering beyond expectations.'], ['02', 'Project Impact', 'Built solutions supporting thousands of users and improving operational efficiency.'], ['03', 'Enterprise Development', 'Experience delivering scalable, release-ready applications in global enterprise environments.']].map(([number, title, text]) => <Reveal key={title}><article className="highlight-card"><span>{number}</span><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div></div></section>

      <section className="cta-section">
        <Reveal><div className="container cta-card">
          <div><span>Have a project in mind?</span>
            <h2>Let's build something<br />impactful together.</h2>
          </div>
          <Link className="button button-light" to="/contact">
            Contact Me <ArrowRight size={18} />
          </Link>
        </div>
        </Reveal>
      </section>
    </>
  )
}
