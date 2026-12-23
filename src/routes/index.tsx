import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  Github,
  Lightbulb,
  Linkedin,
  LoaderCircle,
  Menu,
  Moon,
  PanelsTopLeft,
  RefreshCw,
  Send,
  Sparkles,
  Sun,
  UsersRound,
  WandSparkles,
  X,
} from "lucide-react";

import { contactSchema } from "@/lib/contact-schema";
import { sendContactMessage } from "@/lib/contact.functions";

type ContactField = "fullName" | "email" | "subject" | "message";
type ContactValues = Record<ContactField, string> & { companyWebsite: string };

const emptyContact: ContactValues = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  companyWebsite: "",
};

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Web & Software Development",
    description:
      "Responsive websites and scalable software applications, thoughtfully engineered to solve real-world problems.",
    tag: "ENGINEERED TO SCALE",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description:
      "Intelligent solutions that put data, automation and machine learning to work in practical, human ways.",
    tag: "INTELLIGENCE, APPLIED",
  },
  {
    number: "03",
    icon: PanelsTopLeft,
    title: "UI/UX & Digital Experiences",
    description:
      "Clear, accessible interfaces that feel natural to use and help people do their best work.",
    tag: "MADE FOR PEOPLE",
  },
  {
    number: "04",
    icon: RefreshCw,
    title: "Digital Transformation",
    description:
      "Practical technology that helps modernise processes, connect teams and open up new possibilities.",
    tag: "CHANGE WITH PURPOSE",
  },
];

const principles = [
  {
    icon: Lightbulb,
    title: "Innovation first",
    text: "We stay curious, challenge the obvious and look for the idea that makes everything click.",
  },
  {
    icon: UsersRound,
    title: "People-centred design",
    text: "We begin with the people on the other side of the screen and build around what they need.",
  },
  {
    icon: Check,
    title: "Quality engineering",
    text: "Careful craft, clear thinking and dependable details turn a good idea into a great experience.",
  },
  {
    icon: ArrowUpRight,
    title: "Growth-oriented solutions",
    text: "We make choices that work today and leave room for what your business becomes tomorrow.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TechBuddy Labs — Think Beyond. Build Beyond." },
      {
        name: "description",
        content:
          "TechBuddy Labs connects ambitious ideas with thoughtful design and intelligent technology to build digital experiences that move people forward.",
      },
      { property: "og:title", content: "TechBuddy Labs — Think Beyond. Build Beyond." },
      {
        property: "og:description",
        content:
          "Where ideas connect with technology. Discover thoughtful digital solutions from TechBuddy Labs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function NetworkArtwork() {
  return (
    <div className="network-art" aria-label="Abstract illustration of connected ideas" role="img">
      <div className="art-orbit art-orbit-one" />
      <div className="art-orbit art-orbit-two" />
      <div className="art-orbit art-orbit-three" />
      <svg className="network-lines" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="connection-gradient" x1="110" y1="80" x2="480" y2="520" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--brand-lavender)" stopOpacity=".9" />
            <stop offset="1" stopColor="var(--brand-violet)" stopOpacity=".32" />
          </linearGradient>
          <radialGradient id="core-gradient" cx="0" cy="0" r="1" gradientTransform="translate(298 296) rotate(90) scale(178)" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--brand-violet)" stopOpacity=".52" />
            <stop offset="1" stopColor="var(--brand-violet)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="178" fill="url(#core-gradient)" />
        <path className="connection-path" d="M109 192 221 247l87-135 97 112 77-56-43 150 62 117-140-14-61 91-75-117-132 31 71-119-55-115Z" />
        <path className="connection-path secondary-path" d="m109 192 189 104 107-72 41 194-137-82-188 33 218-193 52 207" />
        <circle className="network-node" cx="109" cy="192" r="6" />
        <circle className="network-node" cx="221" cy="247" r="5" />
        <circle className="network-node node-bright" cx="308" cy="112" r="7" />
        <circle className="network-node" cx="405" cy="224" r="5" />
        <circle className="network-node node-bright" cx="482" cy="168" r="7" />
        <circle className="network-node" cx="439" cy="318" r="5" />
        <circle className="network-node node-bright" cx="501" cy="435" r="7" />
        <circle className="network-node" cx="361" cy="421" r="5" />
        <circle className="network-node" cx="300" cy="512" r="6" />
        <circle className="network-node node-bright" cx="225" cy="395" r="7" />
        <circle className="network-node" cx="93" cy="426" r="5" />
        <circle className="network-node" cx="164" cy="307" r="4" />
        <circle className="core-ring" cx="300" cy="300" r="46" />
        <path d="M286 299h28m-14-14v28" className="core-cross" />
      </svg>
      <div className="art-float float-idea"><Sparkles size={16} /><span>Ideas, connected</span></div>
      <div className="art-float float-built"><span className="live-dot" />Built to move forward</div>
      <div className="art-caption">A LITTLE CURIOSITY<br />GOES A LONG WAY <ArrowDownRight size={17} /></div>
    </div>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span /><span /><span /><span />
    </span>
  );
}

function Index() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [themeReady, setThemeReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [feedback, setFeedback] = useState<{ kind: "success" | "notice" | "error"; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const submitContact = useServerFn(sendContactMessage);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("techbuddy-theme");
    const nextTheme = storedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("techbuddy-theme", theme);
  }, [theme, themeReady]);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    const validation = contactSchema.safeParse(values);
    if (!validation.success) {
      const nextErrors: Partial<Record<ContactField, string>> = {};
      const fields: ContactField[] = ["fullName", "email", "subject", "message"];
      for (const field of fields) {
        const issue = validation.error.issues.find((item) => item.path[0] === field);
        if (issue) nextErrors[field] = issue.message;
      }
      setFieldErrors(nextErrors);
      setFeedback({ kind: "error", text: "A few details need your attention before you send this." });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContact({ data: validation.data });
      if (!result.ok) {
        setFeedback({ kind: "error", text: "We couldn’t send your message just now. Please try again." });
        return;
      }
      setValues(emptyContact);
      setFieldErrors({});
      setFeedback(
        result.notificationSent
          ? { kind: "success", text: "Thank you — your message is on its way. We’re glad you reached out." }
          : { kind: "notice", text: "Your message is saved, but we couldn’t notify the team automatically. Please try again later." },
      );
    } catch {
      setFeedback({ kind: "error", text: "We couldn’t send your message just now. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar-wrap">
        <div className="topbar">
          <a className="brand" href="#home" aria-label="TechBuddy Labs home">
            <BrandMark />
            <span className="brand-name">techbuddy<span>labs</span></span>
          </a>
          <nav className={`desktop-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="button button-nav" href="#contact">Let’s connect <ArrowUpRight size={15} /></a>
            <button
              ref={menuButtonRef}
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
        <nav id="mobile-navigation" className={`mobile-nav${menuOpen ? " mobile-nav-open" : ""}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
          {navigation.map((item) => (
            <a key={item.label} href={item.href} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={15} /></a>
          ))}
          <a className="mobile-connect" href="#contact" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>Let’s connect <ArrowRight size={16} /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> WHERE IDEAS MEET TECHNOLOGY</p>
              <h1 id="hero-title">Technology shouldn’t just work.<br /><span>It should move you forward.</span></h1>
              <p className="hero-description">We turn ambitious ideas into intelligent digital experiences through innovative engineering, thoughtful design and technology that makes a difference.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#services">Discover what we do <ArrowRight size={17} /></a>
                <a className="button button-quiet" href="#contact">Start a conversation <ArrowUpRight size={16} /></a>
              </div>
              <div className="hero-footnote"><span className="hero-footnote-rule" /> Thoughtful by design. Forward by nature.</div>
            </div>
            <NetworkArtwork />
          </div>
          <a className="hero-scroll" href="#about" aria-label="Scroll to About TechBuddy Labs"><span /> SCROLL TO EXPLORE</a>
          <div className="hero-index" aria-hidden="true">TBL <span>—</span> 01</div>
        </section>

        <section className="about section-pad" id="about" aria-labelledby="about-title">
          <div className="section-container about-grid">
            <div className="about-visual" data-reveal>
              <div className="about-visual-top"><span>THE HUMAN SIDE OF WHAT’S NEXT</span><WandSparkles size={16} /></div>
              <div className="about-orbit-wrap" aria-hidden="true">
                <div className="about-orbit orbit-a" /><div className="about-orbit orbit-b" /><div className="about-orbit orbit-c" />
                <div className="about-center"><BrandMark /><span>GOOD IDEAS<br />GROW HERE</span></div>
                <span className="orbit-dot dot-a" /><span className="orbit-dot dot-b" /><span className="orbit-dot dot-c" />
              </div>
              <div className="about-visual-foot"><span>01 — LISTEN</span><span>02 — IMAGINE</span><span>03 — MAKE</span></div>
              <div className="about-side-note">MADE OF<br />CURIOSITY <span>✳</span></div>
            </div>
            <div className="about-copy" data-reveal>
              <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT US</p>
              <h2 id="about-title">Curiosity drives innovation.<br /><span>We make it happen.</span></h2>
              <p className="section-lead">TechBuddy Labs is a forward-thinking technology startup focused on developing meaningful digital solutions — the kind that feel useful, intuitive and genuinely move things forward.</p>
              <p>We bring creative problem-solving together with thoughtful engineering to turn complex challenges into clear, human-friendly experiences. From the first sketch to the last detail, we keep asking: how could this work better?</p>
              <a className="text-link" href="#why">Get to know our approach <ArrowRight size={16} /></a>
              <div className="about-traits">
                <span><i /> Creative problem-solving</span><span><i /> Technology-driven development</span>
                <span><i /> User-focused experiences</span><span><i /> Continuous innovation</span>
              </div>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services" aria-labelledby="services-title">
          <div className="section-container">
            <div className="section-heading services-heading" data-reveal>
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> WHAT WE BRING TO THE TABLE</p>
                <h2 id="services-title">Turning possibilities<br /><span>into practical solutions.</span></h2>
              </div>
              <p className="heading-aside">Good technology should solve something real. We pair the right ideas with the right expertise to make that happen.</p>
            </div>
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.number} data-reveal>
                    <div className="service-card-top"><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={21} strokeWidth={1.6} /></span></div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="service-card-bottom"><span>{service.tag}</span><ArrowUpRight size={17} /></div>
                  </article>
                );
              })}
            </div>
            <div className="services-footer" data-reveal><span>Not sure where to begin?</span><a className="text-link" href="#contact">Let’s figure it out together <ArrowRight size={16} /></a></div>
          </div>
        </section>

        <section className="why section-pad" id="why" aria-labelledby="why-title">
          <div className="why-decoration" aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="section-container">
            <div className="why-heading" data-reveal>
              <p className="eyebrow"><span className="eyebrow-line" /> THE WAY WE THINK</p>
              <h2 id="why-title">Good technology starts<br /><span>with better thinking.</span></h2>
              <p>Tools are only part of the story. It’s the thinking behind them that makes technology matter.</p>
            </div>
            <div className="principles-grid">
              {principles.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <article className="principle" key={principle.title} data-reveal>
                    <span className="principle-index">0{index + 1}</span>
                    <span className="principle-icon"><Icon size={19} strokeWidth={1.7} /></span>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                    <span className="principle-rule" />
                  </article>
                );
              })}
            </div>
            <div className="why-signoff" data-reveal><span>Think beyond. Build beyond.</span><span className="signoff-star">✳</span></div>
          </div>
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <div className="section-container contact-grid">
            <div className="contact-copy" data-reveal>
              <p className="eyebrow"><span className="eyebrow-line" /> YOUR IDEA, YOUR NEXT CHAPTER</p>
              <h2 id="contact-title">Have an idea?<br /><span>Let’s build something meaningful.</span></h2>
              <p className="section-lead">Big idea, early thought or a problem you can’t stop thinking about — we’d love to hear what’s on your mind.</p>
              <div className="contact-note"><span className="contact-note-icon"><Sparkles size={19} /></span><p><strong>A good conversation starts anywhere.</strong><br />Tell us a little about what you’re imagining and we’ll take it from there.</p></div>
              <div className="contact-decoration" aria-hidden="true"><span>LET’S MAKE<br />SOMETHING<br /><i>MATTER.</i></span><ArrowUpRight size={34} /></div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate data-reveal>
              <div className="form-heading"><span>01 / SAY HELLO</span><span className="form-required"><b>*</b> Required fields</span></div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="full-name">Full name <span>*</span></label>
                  <input id="full-name" name="fullName" autoComplete="name" maxLength={100} required value={values.fullName} onChange={(event) => updateField("fullName", event.target.value)} aria-invalid={Boolean(fieldErrors.fullName)} aria-describedby={fieldErrors.fullName ? "full-name-error" : undefined} placeholder="Your name" />
                  {fieldErrors.fullName && <span className="field-error" id="full-name-error">{fieldErrors.fullName}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email address <span>*</span></label>
                  <input id="email" name="email" type="email" autoComplete="email" maxLength={255} required value={values.email} onChange={(event) => updateField("email", event.target.value)} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "email-error" : undefined} placeholder="you@example.com" />
                  {fieldErrors.email && <span className="field-error" id="email-error">{fieldErrors.email}</span>}
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="subject">Subject <span>*</span></label>
                <input id="subject" name="subject" maxLength={160} required value={values.subject} onChange={(event) => updateField("subject", event.target.value)} aria-invalid={Boolean(fieldErrors.subject)} aria-describedby={fieldErrors.subject ? "subject-error" : undefined} placeholder="What’s on your mind?" />
                {fieldErrors.subject && <span className="field-error" id="subject-error">{fieldErrors.subject}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="message">Your message <span>*</span></label>
                <textarea id="message" name="message" maxLength={3000} required rows={5} value={values.message} onChange={(event) => updateField("message", event.target.value)} aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? "message-error" : "message-hint"} placeholder="A few words about your idea, challenge or big question…" />
                {fieldErrors.message ? <span className="field-error" id="message-error">{fieldErrors.message}</span> : <span className="field-hint" id="message-hint">A little context helps us start in the right place.</span>}
              </div>
              <div className="website-field" aria-hidden="true">
                <label htmlFor="company-website">Company website</label>
                <input id="company-website" name="companyWebsite" tabIndex={-1} autoComplete="off" value={values.companyWebsite} onChange={(event) => setValues((current) => ({ ...current, companyWebsite: event.target.value }))} />
              </div>
              {feedback && <div className={`form-feedback feedback-${feedback.kind}`} role={feedback.kind === "error" ? "alert" : "status"}>{feedback.kind === "success" && <Check size={17} />}{feedback.text}</div>}
              <button className="button button-submit" type="submit" disabled={submitting}>
                {submitting ? <><LoaderCircle className="spinner" size={17} /> Sending your message…</> : <>Send your message <Send size={16} /></>}
              </button>
              <p className="privacy-note">Your details are only used to respond to this message.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-container">
          <div className="footer-main">
            <div className="footer-brand-block">
              <a className="brand footer-brand" href="#home" aria-label="TechBuddy Labs home"><BrandMark /><span className="brand-name">techbuddy<span>labs</span></span></a>
              <p>Thoughtful design. Intelligent technology.<br />A little more possibility in every build.</p>
            </div>
            <div className="footer-nav-block"><span className="footer-label">EXPLORE</span><div className="footer-nav">{navigation.map((item) => <a key={item.label} href={item.href}>{item.label}</a>)}</div></div>
            <div className="footer-connect-block"><span className="footer-label">FIND YOUR PEOPLE</span><p>We’re always up for a good idea.</p><div className="social-links"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="Explore LinkedIn"><Linkedin size={17} /></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="Explore GitHub"><Github size={17} /></a></div></div>
          </div>
          <div className="footer-bottom"><span>© TechBuddy Labs. All ideas welcome.</span><a href="#home">Back to the beginning <ArrowUpRight size={14} /></a><span className="footer-made">THINK BEYOND <i>✳</i> BUILD BEYOND</span></div>
        </div>
      </footer>
    </div>
  );
}