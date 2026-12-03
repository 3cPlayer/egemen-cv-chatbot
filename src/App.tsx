import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bot, Braces, BriefcaseBusiness,
  Check, ChevronRight, CircleDot, Cloud, Code2, Database, Download,
  ExternalLink, Github, GraduationCap, Layers3, Linkedin, Mail, Menu,
  MessageCircle, Send, ShieldCheck, Sparkles, Terminal, Trophy, X
} from 'lucide-react';

type ChatItem = { id: number; role: 'assistant' | 'user'; text: string };
const suggestions = [
  'What is Carom App?',
  'What technologies does Egemen use?',
  'Tell me about his chess achievements',
  'How can I contact him?'
];

const techGroups = [
  { name: 'Languages & frameworks', icon: Code2, items: ['Python', 'TypeScript', 'React', 'Flutter'] },
  { name: 'Backend & infrastructure', icon: Cloud, items: ['Docker', 'Cloudflare', 'Databases'] },
  { name: 'Specializations', icon: Braces, items: ['Video Processing', 'OCR / PyTesseract', 'Similarity Algorithms', 'Shodan / OSINT'] }
];

const initialMessage: ChatItem = {
  id: 1, role: 'assistant',
  text: "Hi! I'm Egemen's CV assistant. Ask me anything about his projects, education, experience, technical skills, or chess background."
};

function BilliardIllustration() {
  return <div className="visual-stage" aria-label="Abstract billiards tracking and computer vision illustration" role="img">
    <div className="stage-topline"><span><CircleDot size={12}/> CAROM / SPATIAL ENGINE</span><span>RESEARCH / 2026</span></div>
    <svg className="billiards-art" viewBox="0 0 560 390" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="felt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#233e36"/><stop offset="1" stopColor="#0e2825"/></linearGradient>
        <radialGradient id="cue" cx="35%" cy="28%"><stop stopColor="#ffffff"/><stop offset="1" stopColor="#bfc7bf"/></radialGradient>
        <radialGradient id="yellow" cx="35%" cy="28%"><stop stopColor="#fff3bb"/><stop offset="1" stopColor="#dea72f"/></radialGradient>
        <radialGradient id="red" cx="35%" cy="28%"><stop stopColor="#ff9c85"/><stop offset="1" stopColor="#ab493d"/></radialGradient>
        <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#e8ffe1" fillOpacity=".12"/></pattern>
      </defs>
      <rect x="28" y="35" width="504" height="316" rx="23" fill="#121d1d" stroke="#61866a" strokeOpacity=".43" strokeWidth="12"/>
      <rect x="43" y="50" width="474" height="286" rx="11" fill="url(#felt)" />
      <rect x="43" y="50" width="474" height="286" rx="11" fill="url(#dots)" />
      <path d="M280 50V336M43 193H517" stroke="#9de59f" strokeDasharray="5 9" strokeOpacity=".16" />
      <path d="M164 245L285 147L418 238" stroke="#bdff78" strokeWidth="2.2" strokeDasharray="8 7" strokeOpacity=".9"/>
      <path d="M164 245L376 83" stroke="#c1e7ff" strokeOpacity=".32" strokeWidth="1.5"/>
      <path d="M285 147L418 238" stroke="#bdff78" strokeOpacity=".27" strokeWidth="14" />
      <circle cx="164" cy="245" r="24" fill="url(#cue)" stroke="#fff" strokeOpacity=".8"/>
      <circle cx="285" cy="147" r="24" fill="url(#yellow)" stroke="#ffe3a1" strokeOpacity=".7"/>
      <circle cx="418" cy="238" r="24" fill="url(#red)" stroke="#ffd2c2" strokeOpacity=".45"/>
      <g fill="#bdff78"><circle cx="164" cy="245" r="3.8"/><circle cx="285" cy="147" r="3.8"/><circle cx="418" cy="238" r="3.8"/></g>
      <g stroke="#bdff78" strokeOpacity=".4"><circle cx="164" cy="245" r="36" strokeDasharray="3 7"/><circle cx="285" cy="147" r="36" strokeDasharray="3 7"/><circle cx="418" cy="238" r="36" strokeDasharray="3 7"/></g>
      <g fill="#c9fbc1" fontFamily="monospace" fontSize="11"><text x="97" y="209">P1 (x,y)</text><text x="300" y="110">P2</text><text x="440" y="210">P3</text></g>
      <path d="M38 41h40M38 41v37M522 41h-40M522 41v37M38 347h40M38 347v-37M522 347h-40M522 347v-37" stroke="#bdff78" strokeWidth="2" strokeOpacity=".8"/>
    </svg>
    <div className="stage-bottom"><span className="status-pulse"/><span>FRAME DETECTION</span><span className="stage-progress"><b/></span><span>ACTIVE</span></div>
    <div className="floating-node"><span>VISION PIPELINE</span><strong>Video → Coordinates → Similarity</strong></div>
  </div>;
}

function ChatPanel() {
  const [items, setItems] = useState<ChatItem[]>([initialMessage]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<string | null>(null);
  const bottom = useRef<HTMLDivElement | null>(null);
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [items, loading]);

  async function submit(raw: string) {
    const message = raw.trim();
    if (!message || loading) return;
    setDraft('');
    const history = items.map(({ role, text }) => ({ role, content: text })).slice(-6);
    setItems(prev => [...prev, { id: Date.now(), role: 'user', text: message }]);
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'The assistant is unavailable.');
      setItems(prev => [...prev, { id: Date.now() + 1, role: 'assistant', text: data.answer }]);
      setMode(data.mode);
    } catch (_err) {
      setItems(prev => [...prev, {
        id: Date.now() + 1, role: 'assistant',
        text: "Sorry, I'm having trouble connecting to the server. Please try again or contact Egemen by email."
      }]);
    } finally { setLoading(false); }
  }
  function onSubmit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); void submit(draft); }
  return <section className="assistant-card" id="chatbot" aria-labelledby="chat-title">
    <div className="chat-topbar">
      <div className="assistant-avatar"><Bot size={21}/></div>
      <div className="chat-title-wrap"><strong id="chat-title">Ask about Egemen</strong><span><span className="tiny-online"/> CV knowledge assistant</span></div>
      <span className="chat-top-icon"><Sparkles size={16}/></span>
    </div>
    <div className="chat-body" aria-live="polite" aria-label="Conversation">
      {items.map(msg => <div className={'chat-row ' + msg.role} key={msg.id}>
        {msg.role === 'assistant' && <span className="chat-mini-avatar"><Bot size={14}/></span>}
        <div className="chat-bubble">{msg.text}</div>
      </div>)}
      {loading && <div className="chat-row assistant"><span className="chat-mini-avatar"><Bot size={14}/></span><div className="chat-bubble typing"><span/><span/><span/></div></div>}
      <div ref={bottom}/>
    </div>
    <div className="chat-bottom">
      {items.length < 4 && <div className="quick-questions">
        {suggestions.map(q => <button type="button" key={q} onClick={() => void submit(q)} disabled={loading}>{q} <ArrowUpRight size={13}/></button>)}
      </div>}
      <form className="chat-form" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="chat-message">Ask a question about the CV</label>
        <input id="chat-message" autoComplete="off" maxLength={500} placeholder="Ask me anything about my CV..." value={draft} onChange={e => setDraft(e.target.value)} disabled={loading}/>
        <button type="submit" aria-label="Send message" disabled={loading || !draft.trim()}><Send size={18}/></button>
      </form>
      <div className="chat-footer"><ShieldCheck size={12}/><span>{mode === 'ai' ? 'AI assistant · CV-grounded' : 'Built on real CV facts · No sign-in needed'}</span></div>
    </div>
  </section>;
}

const contact = 'mailto:egemengayret7688@gmail.com';
function App() {
  const [menu, setMenu] = useState(false);
  return <>
    <header className="site-header"><div className="shell nav">
      <a href="#top" className="brand" aria-label="Egemen Gayret Home"><span className="brand-mark">EG<span>.</span></span><span className="brand-label">PORTFOLIO <i>/</i> 2026</span></a>
      <nav className={menu ? 'links open' : 'links'} aria-label="Main navigation">
        <a href="#about" onClick={() => setMenu(false)}>About</a>
        <a href="#projects" onClick={() => setMenu(false)}>Projects</a>
        <a href="#experience" onClick={() => setMenu(false)}>Experience</a>
        <a href="#skills" onClick={() => setMenu(false)}>Skills</a><a href="#chatbot" onClick={() => setMenu(false)}>Chatbot</a>
      </nav>
      <div className="nav-end"><a className="nav-contact" href={contact}>Get in touch <ArrowUpRight size={16}/></a><button className="menu-button" type="button" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'}>{menu ? <X/> : <Menu/>}</button></div>
    </div></header>
    <main id="top">
      <div className="shell">
        <section className="hero" id="about">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-pulse"/> SOFTWARE · SYSTEMS · STRATEGY</div>
            <h1>Curious by nature.<br/><span>Driven to build.</span></h1>
            <p className="hero-lead">I'm <strong>Egemen Gayret</strong> — a Management Information Systems student at <strong>Boğaziçi University</strong>, exploring the space between software engineering, intelligent systems, and analytical thinking.</p>
            <div className="hero-actions"><a className="primary-button" href="#projects">Explore my work <ArrowDownRight size={18}/></a><a className="ghost-button" href="/Egemen_Gayret_CV.pdf" download>Download CV <Download size={17}/></a></div>
            <div className="hero-micro"><div><strong>İstanbul, Türkiye</strong><span>Based in</span></div><span className="micro-divider"/><div><strong>2028</strong><span>Expected graduation</span></div><span className="micro-divider"/><div><strong>BSc · MIS</strong><span>Boğaziçi University</span></div></div>
          </div>
          <div className="hero-right"><div className="hero-panel-label"><span>01 / WHAT I BUILD</span><span>REAL-WORLD PROJECTS ↗</span></div><BilliardIllustration/><div className="panel-footnote"><span>Featured work — Carom App</span><span>Currently in development</span></div></div>
        </section>
        <div className="ticker" aria-label="Areas of interest"><span>PYTHON</span><b>✳</b><span>COMPUTER VISION</span><b>✳</b><span>BACKEND DEVELOPMENT</span><b>✳</b><span>DATA & ANALYTICS</span><b>✳</b><span>PRODUCT THINKING</span></div>
        <section className="section projects" id="projects"><div className="section-header"><div><div className="section-index">01 — FEATURED PROJECT</div><h2>Things I’m <em>building.</em></h2></div><p>From experimental ideas to systems that solve problems.</p></div>
          <div className="featured-project"><div className="featured-main"><div className="tag"><span className="tag-dot"/> IN DEVELOPMENT · 2026—PRESENT</div><h3>Carom <span>App.</span></h3><p>A billiards video intelligence application. Turning real match footage into structured coordinates and similarity-based discoveries — with an interactive user experience at the core.</p><div className="feature-list"><div><span>01</span> Video understanding & coordinate extraction</div><div><span>02</span> Similarity-based matching & retrieval</div><div><span>03</span> Backend architecture & data organization</div></div><div className="project-tech"><span>Python</span><span>Video processing</span><span>OCR</span><span>Databases</span><span>Docker</span></div></div><div className="featured-side"><div className="process-label">SYSTEM PIPELINE / CONCEPT</div><div className="pipeline"><div><span><CircleDot size={17}/></span><strong>Video input</strong><small>Match footage</small></div><ChevronRight size={22}/><div><span><Braces size={17}/></span><strong>Processing</strong><small>Coordinate extraction</small></div><ChevronRight size={22}/><div><span><Layers3 size={17}/></span><strong>Discovery</strong><small>Similarity analysis</small></div></div><div className="small-note"><Terminal size={16}/> An independent product project; not publicly launched yet.</div></div></div>
          <div className="project-grid"><article className="small-project"><div className="small-proj-top"><span>2019 / FINALIST</span><ArrowUpRight size={20}/></div><div className="project-symbol"><Database size={30}/></div><h3>Smart Septic-Tank Monitoring</h3><p>Sensor-powered monitoring concept for detecting fill levels and automatically requesting vacuum-truck service. Reached a Technopark competition final.</p><span className="small-project-type">IoT CONCEPT · AUTOMATION</span></article><article className="small-project"><div className="small-proj-top"><span>TÜBİTAK / PROTOTYPE</span><ArrowUpRight size={20}/></div><div className="project-symbol"><Sparkles size={30}/></div><h3>Taste Transmission Prototype</h3><p>Proof-of-concept exploration of how taste might be represented and transmitted through a prototype system.</p><span className="small-project-type">RESEARCH · PROTOTYPING</span></article></div>
        </section>
        <section className="section experience" id="experience"><div className="section-header"><div><div className="section-index">02 — BACKGROUND</div><h2>Experience & <em>education.</em></h2></div><p>Technical curiosity, paired with communication and mentoring.</p></div>
          <div className="experience-layout"><div><div className="column-label"><BriefcaseBusiness size={18}/> EXPERIENCE</div><div className="timeline"><div className="timeline-row"><div><b>2024–2025</b></div><div><h3>Academic Mentor</h3><strong>Baykuş · YKS preparation</strong><p>Supported university entrance exam candidates with personalized study planning, progress monitoring and academic guidance.</p></div></div><div className="timeline-row"><div><b>2023–2024</b></div><div><h3>Private Tutor</h3><strong>Mathematics & Science</strong><p>Delivered individual lessons, adapting teaching methods to different learning styles and goals.</p></div></div></div></div><div><div className="column-label"><GraduationCap size={18}/> EDUCATION</div><div className="timeline"><div className="timeline-row"><div><b>2028</b></div><div><h3>Boğaziçi University</h3><strong>BSc · Management Information Systems</strong><p>Third-year undergraduate. Passed the Boğaziçi University English Proficiency Test (BUEPT).</p></div></div><div className="timeline-row"><div><b>HIGH SCHOOL</b></div><div><h3>İzmir Fen Lisesi</h3><strong>Science High School</strong><p>Early foundation in analytical and scientific problem-solving.</p></div></div></div></div></div>
        </section>
        <section className="section toolkit" id="skills"><div className="section-header"><div><div className="section-index">03 — MY TOOLKIT</div><h2>Skills, tools <em>& interests.</em></h2></div><p>A versatile technical foundation, with a strong curiosity for what comes next.</p></div><div className="skills-grid">{techGroups.map(group => { const Icon = group.icon; return <article key={group.name} className="skill-card"><div className="skill-head"><span className="skill-icon"><Icon size={19}/></span><h3>{group.name}</h3></div><div className="pill-group">{group.items.map(t => <span key={t}>{t}</span>)}</div></article>; })}</div>
          <div className="achievement-strip"><div className="achievement-icon"><Trophy size={24}/></div><div className="achievement-copy"><span className="section-index">BEYOND THE CODE</span><h3>2300–2400 <span>Chess.com Blitz</span></h3><p>Top 0.1% of players (reported 99.9th percentile) · Competitive strategy and decision-making under pressure.</p></div><a href="https://www.chess.com/member/gayretcaki" target="_blank" rel="noopener noreferrer">View profile <ArrowUpRight size={16}/></a></div>
          <div className="extra-knowledge"><div><strong>FINANCIAL MARKETS</strong><p>Independent study of fundamental analysis, technical indicators, and market trends.</p></div><div><strong>LANGUAGES</strong><p>Turkish (native) · English (advanced) · German & Korean (beginner)</p></div></div>
        </section>
        <section className="section chat-section"><div className="chat-section-copy"><div className="section-index">04 — INTERACTIVE CV</div><h2>Have a question?<br/><em>Ask my assistant.</em></h2><p>Rather than just reading a résumé, have a conversation with it. Ask about the technology behind Carom App, my background, or what I like working on.</p><ul><li><Check size={16}/> Answers grounded in my CV</li><li><Check size={16}/> Works without signing in</li><li><Check size={16}/> Optional AI-powered mode</li></ul><div className="chat-section-decoration"><MessageCircle size={24}/><span>LET'S TALK TECH.</span><ArrowRight size={48}/></div></div><ChatPanel/></section>
        <footer className="footer"><div className="footer-main"><div><div className="section-index">LET'S CONNECT</div><h2>Let's build <em>something.</em></h2><p>Open to thoughtful conversations about software, products, and meaningful opportunities.</p></div><a className="footer-mail" href={contact}>Email me <ArrowUpRight size={25}/></a></div><div className="footer-bottom"><div><span className="footer-monogram">EG<span>.</span></span><span>© {new Date().getFullYear()} Egemen Gayret</span></div><div className="socials"><a href="https://www.linkedin.com/in/egemen-gayret-307644285/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href="https://github.com/3cPlayer" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18}/></a><a href="https://www.chess.com/member/gayretcaki" target="_blank" rel="noopener noreferrer" aria-label="Chess.com"><ExternalLink size={17}/></a><a href={contact} aria-label="Email"><Mail size={18}/></a></div><span>Built with React · Express · Render</span></div></footer>
      </div>
    </main>
    <a className="mobile-chat-link" href="#chatbot"><Bot size={19}/> Ask my CV assistant</a>
  </>;
}
export default App;
