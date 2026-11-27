import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  FileWarning,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from "lucide-react";
import Projects from "./components/Projects";
import {
  about,
  education,
  experience,
  leadership,
  profile,
  skills,
} from "./data/site";

const NAV = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;

function Section({
  id,
  title,
  kicker,
  children,
}: {
  id: string;
  title: string;
  kicker: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="border-t border-line py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          {kicker}
        </p>
        <h2
          id={`${id}-h`}
          className="mb-10 mt-2 text-3xl font-semibold tracking-tight text-white"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function useActive(ids: readonly string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((i) => {
      const el = document.getElementById(i);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function useResume() {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    // dev servers return index.html for missing files, so verify the content type
    fetch(profile.resume, { method: "HEAD" })
      .then((r) =>
        setOk(r.ok && (r.headers.get("content-type") ?? "").includes("pdf")),
      )
      .catch(() => setOk(false));
  }, []);
  return ok;
}

const btnP =
  "inline-flex items-center gap-2 rounded-md bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-emerald-300 transition-colors";
const btnS =
  "inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-medium hover:border-emerald-400 hover:text-emerald-300 transition-colors";

export default function App() {
  const ids = NAV.map((n) => n[0]);
  const active = useActive(ids);
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const resume = useResume();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };
  const link = (id: string, label: string, mobile = false) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setMenu(false)}
      aria-current={active === id ? "true" : undefined}
      className={`${mobile ? "block py-3 text-base" : "text-sm"} transition-colors ${active === id ? "text-emerald-400" : "text-mute hover:text-white"}`}
    >
      {label}
    </a>
  );
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-emerald-400 focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5"
        >
          <a
            href="#top"
            className="font-mono text-lg font-bold text-emerald-400"
            aria-label="Abhishek Vijay Badiger, home"
          >
            {profile.initials}
            <span className="text-white">.</span>
          </a>
          <div className="hidden gap-7 md:flex">
            {NAV.map(([i, l]) => link(i, l))}
          </div>
          <button
            className="rounded p-2 md:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
        {menu && (
          <div
            id="mobile-menu"
            className="border-t border-line px-5 pb-3 md:hidden"
          >
            {NAV.map(([i, l]) => link(i, l, true))}
          </div>
        )}
      </header>

      <main id="main">
        <section
          id="top"
          className="mx-auto max-w-5xl px-5 pb-24 pt-20 sm:pt-32"
        >
          <div className="reveal grid items-center gap-12 md:grid-cols-[1fr_auto]">
            <div>
              <p className="font-mono text-sm text-emerald-400">
                {profile.location}
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
                Hi, I'm <span className="text-emerald-400">{profile.name}</span>
              </h1>
              <p className="mt-5 text-xl text-zinc-300">{profile.headline}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-mute">
                {profile.summary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className={btnP}>
                  View Projects <ArrowRight size={16} aria-hidden />
                </a>
                <a href="#contact" className={btnS}>
                  Contact Me
                </a>
              </div>
              <div className="mt-8 flex items-center gap-5 text-mute">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="hover:text-emerald-400"
                >
                  <Github />
                </a>
                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="hover:text-emerald-400"
                  >
                    <Linkedin />
                  </a>
                ) : (
                  <span
                    className="text-xs"
                    title="Add your LinkedIn URL in site.ts"
                  >
                    LinkedIn: add URL
                  </span>
                )}
              </div>
            </div>
            <div className="hidden md:block">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Portrait of Abhishek Vijay Badiger"
                  width={224}
                  height={224}
                  className="h-50 w-50px rounded-lg border border-line object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label="Profile photo placeholder"
                  className="flex h-56 w-56 items-center justify-center rounded-lg border border-line bg-gradient-to-br from-panel to-ink font-mono text-6xl font-bold text-emerald-400/80"
                >
                  {profile.initials}
                </div>
              )}
            </div>
          </div>
        </section>

        <Section id="about" kicker="01 / About" title="About me">
          <div className="max-w-2xl space-y-4 leading-relaxed text-mute">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="skills" kicker="02 / Skills" title="Skills">
          <p className="mb-8 flex flex-wrap gap-x-6 gap-y-1 text-sm text-mute">
            <span>
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Confident (used regularly)
            </span>
            <span>
              <span className="mr-2 inline-block h-2 w-2 rounded-full border border-mute" />
              Familiar (still learning)
            </span>
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="mb-3 text-sm font-semibold text-white">
                  {g.group}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s.name}
                      className={`rounded-md border px-3 py-1 text-sm ${s.level === "confident" ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200" : "border-line text-mute"}`}
                    >
                      {s.name}
                      <span className="sr-only"> ({s.level})</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" kicker="03 / Work" title="Featured projects">
          <Projects />
        </Section>

        <Section
          id="experience"
          kicker="04 / Experience"
          title="Experience & activities"
        >
          {experience.length === 0 ? (
            <p className="text-mute">Experience entries will appear here.</p>
          ) : (
            <ol className="space-y-8 border-l border-line pl-6">
              {experience.map((e) => (
                <li key={e.role}>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-white">{e.role}</h3>
                    <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-xs text-amber-300">
                      {e.status}
                    </span>
                  </div>
                  <p className="text-sm text-mute">
                    {e.org} · {e.dates}
                  </p>
                  <ul className="mt-2 list-disc pl-5 text-sm text-mute">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          )}
          <h3 className="mb-4 mt-14 font-semibold text-white">Leadership</h3>
          {leadership.map((l) => (
            <div
              key={l.role}
              className="max-w-xl rounded-lg border border-line bg-panel p-5"
            >
              <p className="font-medium text-white">{l.role}</p>
              <p className="text-sm text-mute">{l.org}</p>
              <p className="mt-2 text-xs text-mute">{l.note}</p>
            </div>
          ))}
        </Section>

        <Section id="education" kicker="05 / Education" title="Education">
          <ol className="space-y-8 border-l border-line pl-6">
            {education.map((e) => (
              <li key={e.title}>
                <p className="font-mono text-xs text-emerald-400">{e.when}</p>
                <h3 className="font-semibold text-white">{e.title}</h3>
                <p className="text-sm text-mute">{e.place}</p>
                <p className="text-sm text-zinc-300">{e.note}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" kicker="06 / Contact" title="Get in touch">
          <p className="mb-6 max-w-xl text-mute">
            I'm looking for internships and entry-level software roles. The
            quickest way to reach me is email.
          </p>
          <div className="flex flex-wrap gap-3">
            {profile.email ? (
              <>
                <a href={`mailto:${profile.email}`} className={btnP}>
                  <Mail size={16} aria-hidden /> {profile.email}
                </a>
                <button onClick={copy} className={btnS}>
                  {copied ? (
                    <Check size={16} aria-hidden />
                  ) : (
                    <Copy size={16} aria-hidden />
                  )}
                  {copied ? "Copied" : "Copy email"}
                </button>
              </>
            ) : (
              <span
                className={`${btnS} cursor-not-allowed opacity-60`}
                aria-disabled="true"
              >
                <Mail size={16} aria-hidden /> Email: set in site.ts
              </span>
            )}
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className={btnS}
            >
              <Github size={16} aria-hidden /> GitHub
            </a>
            {profile.linkedin ? (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className={btnS}
              >
                <Linkedin size={16} aria-hidden /> LinkedIn
              </a>
            ) : (
              <span
                className={`${btnS} cursor-not-allowed opacity-60`}
                aria-disabled="true"
              >
                <Linkedin size={16} aria-hidden /> LinkedIn: set in site.ts
              </span>
            )}
          </div>
          <div className="mt-10">
            {resume === true ? (
              <a href={profile.resume} download className={btnS}>
                <Download size={16} aria-hidden /> Download Resume
              </a>
            ) : (
              <p className="inline-flex items-start gap-2 text-sm text-mute">
                <FileWarning
                  size={16}
                  className="mt-0.5 shrink-0"
                  aria-hidden
                />
                {resume === null
                  ? "Checking resume…"
                  : "Resume not available yet. Add your PDF as public/resume.pdf."}
              </p>
            )}
          </div>
        </Section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-mute">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-emerald-400"
            >
              <Github size={18} />
            </a>
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-emerald-400"
              >
                <Linkedin size={18} />
              </a>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
