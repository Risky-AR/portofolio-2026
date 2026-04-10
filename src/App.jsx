import { useState, useEffect } from "react";
import "./App.css";
import profilImg from "./assets/profil.jpeg";
import logoImg from "./assets/tixid.jpeg";
import spmbImg from "./assets/spmb.jpeg";

const NAV_LINKS = [
  "Beranda",
  "Tentang",
  "Skill",
  "Pendidikan",
  "Proyek",
  "Kontak",
];

const SKILLS_HARD = [
  { name: "HTML & CSS", level: 90, icon: "🌐" },
  { name: "JavaScript", level: 80, icon: "⚡" },
  { name: "React JS", level: 75, icon: "⚛️" },
  { name: "Laravel / PHP", level: 80, icon: "🐘" },
  { name: "MySQL", level: 75, icon: "🗄️" },
  { name: "Git & GitHub", level: 70, icon: "🔧" },
  { name: "Tailwind CSS", level: 80, icon: "🎨" },
  { name: "Bootstrap", level: 85, icon: "📐" },
];

const SKILLS_SOFT = [
  { name: "Komunikasi", icon: "" },
  { name: "Kerja Tim", icon: "" },
  { name: "Problem Solving", icon: "" },
  { name: "Adaptif", icon: "" },
  { name: "Manajemen Waktu", icon: "" },
  { name: "Kreatif", icon: "" },
];

const EDUCATION = [
  {
    year: "2024 – 2026 Sekarang",
    school: "SMK [Wikrama Bogor]",
    major: "(RPL) Rekayasa Perangkat Lunak",
    desc: "Mempelajari pemrograman, pengembangan web, dan basis data. Aktif dalam proyek sekolah.",
    
    color: "#7c6aff",
  },
  {
    year: "2021 – 2024",
    school: "SMP [Darma Bakti Bogor]",
    major: "Ilmu Pengetahuan Umum",
    desc: "Menyelesaikan pendidikan menengah pertama dengan baik dan aktif dalam kegiatan ekstrakurikuler.",
    
    color: "#22d3ee"
  },
  {
    year: "2016 – 2021",
    school: "SD [Kertamaya Bogor]",
    major: "Sekolah Dasar",
    desc: "Menyelesaikan pendidikan dasar dengan nilai memuaskan dan aktif dalam kegiatan ekstrakurikuler.",
    
    color: "#4ade80",
  },
];

const PROJECTS = [
  {
    title: "TIXD",
    tech: "Laravel",
    techColor: "#ff4d3d",
    desc: "Aplikasi web untuk melihat jadwal tayang bisoskop dan membeli tiket bisoskop dengan dashboard user, admin, staff dan transaksi masuk.",
    tags: ["Laravel", "MySQL", "Bootstrap", "PHP"],
    github: "https://github.com/Risky-AR/TIXID",
    icon: "tixid",
  },
  {
    title: "SPMB",
    tech: "Laravel",
    techColor: "#ff4d3d",
    desc: "Sistem web untuk mendaftar calon siswa baru, dengan dashboard user dan admin yang lengkap.",
    tags: ["Laravel", "MySQL", "Blade", "PHP"],
    github: "https://github.com/Risky-AR/Project_Mandiri_PPDB",
    icon: "spmb",
  },
  {
    title: "Platzi-Fake-Store",
    tech: "React JS",
    techColor: "#22d3ee",
    desc: "Dashboard toko online dengan fitur manajemen produk, keranjang belanja, dan visualisasi data penjualan menggunakan chart interaktif.",
    tags: ["React", "Tailwind", "JavaScript", "API", "Hooks"],
    github: "https://github.com/Risky-AR/platzi-fake-store",
    icon: "🛒",
  },
  {
    title: "Web Jadwal Sholat",
    tech: "React JS",
    techColor: "#22d3ee",
    desc: "Website jadwal sholat harian dengan informasi waktu sholat yang akurat dan bisa mencari kota/kabupaten untuk jadwal sholat di kota/kabupaten tersebut.",
    tags: ["React", "Tailwind CSS", "JavaScript", "Hooks", "API"],
    github: "https://github.com/Risky-AR/web-jadwal-sholat",
    icon: "🕌",
  },
];

/* ── Navbar ── */
function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className={`nav${scrolled ? " nav--stuck" : ""}`}>
      <div className="nav__inner">
        <button className="nav__brand" onClick={() => go("beranda")}>
          kyy<span>.</span>
        </button>

        <nav
          className={`nav__menu${open ? " nav__menu--open" : ""}`}
          aria-label="Navigasi utama"
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l}
              className={`nav__item${active === l.toLowerCase() ? " nav__item--active" : ""}`}
              onClick={() => go(l.toLowerCase())}
            >
              {l}
            </button>
          ))}
        </nav>

        <button
          className={`nav__burger${open ? " nav__burger--open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <section id="beranda" className="hero">
      <div className="hero__noise" />
      <div className="hero__glow hero__glow--a" />
      <div className="hero__glow hero__glow--b" />

      <div className="hero__body">
        <h1 className="hero__name">
          Risky Ari Irawan
        </h1>

        <p className="hero__role">
          <span className="mono">{""}</span> Full Stack Web Developer
        </p>

        <p className="hero__desc">
          Siswa SMK Wikrama Bogor dengan jurusan Rekayasa Perangkat Lunak yang
          suka ngulik web dari frontend sampai backend. Familiar dengan Laravel
          &amp; React JS, siap terjun ke dunia kerja nyata.
        </p>

        <div className="hero__cta">
          <button
            className="btn btn--fill"
            onClick={() =>
              document
                .getElementById("proyek")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Lihat Proyek
          </button>
          <button
            className="btn btn--ghost"
            onClick={() =>
              document
                .getElementById("kontak")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Hubungi Saya
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── About ── */
function About() {
  return (
    <section id="tentang" className="section about">
      <div className="wrap">
        <div className="about__grid">
          <div className="about__card">
            <div className="about__ava">
              <img src={profilImg} alt="Risky Ari Irawan" />
            </div>
            <ul className="about__chips">
              <li>📧 riskyariirawan2@gmail.com</li>
              <li>📱 +62 821-1470-1304</li>
            </ul>
          </div>

          <div className="about__content">
            <h3 className="about__name">Risky Ari Irawan</h3>
            <p className="about__role mono">Siswa RPL · Web Developer</p>
            <p className="about__bio">
              Saya siswa SMK Wikrama Bogor dengan jurusan Rekayasa Perangkat
              Lunak dengan minat besar di pengembangan web. Sudah mengerjakan
              beberapa proyek nyata menggunakan Laravel dan React JS
            </p>
            <p className="about__bio">
              Saya sedang mencari kesempatan PKL atau magang untuk belajar
              langsung dari para profesional dan berkontribusi di proyek yang
              berdampak.
            </p>
            <div className="about__badges">
              <div className="about__badge">
                <div>
                  <strong>Tujuan</strong>
                  <p>Full Stack Developer profesional</p>
                </div>
              </div>
              <div className="about__badge">
                <div>
                  <strong>Status</strong>
                  <p>Siap PKL / Magang / Kerja</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Skills ── */
function Skills() {
  return (
    <section id="skill" className="section skills">
      <div className="wrap">
        <div className="skills__grid">
          <div>
            <h3 className="skills__head"> Hard Skills</h3>
            <div className="skills__bars">
              {SKILLS_HARD.map((s) => (
                <div key={s.name} className="bar__item">
                  <div className="bar__meta">
                    <span>
                      {s.icon} {s.name}
                    </span>
                    <span className="bar__pct">{s.level}%</span>
                  </div>
                  <div className="bar__track">
                    <div
                      className="bar__fill"
                      style={{ "--w": `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="skills__head"> Soft Skills</h3>
            <div className="soft__grid">
              {SKILLS_SOFT.map((s) => (
                <div key={s.name} className="soft__item">
                  <span>{s.icon}</span>
                  {s.name}
                </div>
              ))}
            </div>

            <h3 className="skills__head" style={{ marginTop: 32 }}>
              Tools
            </h3>
            <div className="tools__wrap">
              {[
                "VS Code",
                "Figma",
                "Laravel",
                "Laragon",
                "React JS",
                "npm",
                "Composer",
                "GitHub",
                "MySQL",
                "Flutter",
                "Bootstrap",
                "Tailwind CSS",
              ].map((t) => (
                <span key={t} className="tool__tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Education ── */
function Education() {
  return (
    <section id="pendidikan" className="section edu">
      <div className="wrap">
        <div className="timeline">
          {EDUCATION.map((e, i) => (
            <div key={i} className="tl__item">
              <div className="tl__dot" style={{ "--dc": e.color }}>
                {e.icon}
              </div>
              <div className="tl__card">
                <span className="tl__year">{e.year}</span>
                <h3 className="tl__school">{e.school}</h3>
                <p className="tl__major">{e.major}</p>
                <p className="tl__desc">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Projects ── */
function Projects() {
  const getIconElement = (iconKey) => {
    if (iconKey === "tixid") {
      return <img src={logoImg} alt="TIXD" className="proj__ico-img" />;
    }
    if (iconKey === "spmb") {
      return <img src={spmbImg} alt="SPMB" className="proj__ico-img" />;
    }

    if (
      typeof iconKey === "string" &&
      iconKey.length <= 2 &&
      !iconKey.includes(" ")
    ) {
      return <span>{iconKey}</span>;
    }

    return <span>📦</span>; // fallback
  };

  return (
    <section id="proyek" className="section projects">
      <div className="wrap">
        <div className="proj__grid">
          {PROJECTS.map((p, i) => (
            <div key={i} className="proj__card">
              <div className="proj__top">
                <div className="proj__ico">{getIconElement(p.icon)}</div>
                <span className="proj__badge" style={{ "--bc": p.techColor }}>
                  {p.tech}
                </span>
              </div>
              <h3 className="proj__title">{p.title}</h3>
              <p className="proj__desc">{p.desc}</p>
              <div className="proj__tags">
                {p.tags.map((t) => (
                  <span key={t} className="proj__tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="proj__foot">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj__link"
                >
                  <GithubIcon /> Lihat di GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
function Contact() {
  return (
    <section id="kontak" className="section contact">
      <div className="wrap">
        <p className="contact__sub">
          Tertarik bekerja sama? Langsung hubungi saya di sini.
        </p>
        <div className="contact__cards">
          <a
            href="https://wa.me/6282114701304"
            target="_blank"
            rel="noopener noreferrer"
            className="ccard ccard--wa"
          >
            <div className="ccard__ico">
              <WaIcon size={24} />
            </div>
            <div className="ccard__info">
              <strong>WhatsApp</strong>
              <p>+62 821-1470-1304</p>
              <span>Chat sekarang →</span>
            </div>
          </a>

          <a
            href="https://www.instagram.com/elbiceps_/"
            target="_blank"
            rel="noopener noreferrer"
            className="ccard ccard--ig"
          >
            <div className="ccard__ico">
              <IgIcon size={24} />
            </div>
            <div className="ccard__info">
              <strong>Instagram</strong>
              <p>@elbiceps_</p>
              <span>Lihat profil →</span>
            </div>
          </a>

          <a
            href="mailto:riskyariirawan2@gmail.com"
            className="ccard ccard--mail"
          >
            <div className="ccard__ico">
              <MailIcon size={24} />
            </div>
            <div className="ccard__info">
              <strong>Email</strong>
              <p>riskyariirawan2@gmail.com</p>
              <span>Kirim email →</span>
            </div>
          </a>

          <a
            href="https://github.com/Risky-AR"
            target="_blank"
            rel="noopener noreferrer"
            className="ccard ccard--gh"
          >
            <div className="ccard__ico">
              <GithubIcon size={24} />
            </div>
            <div className="ccard__info">
              <strong>GitHub</strong>
              <p>github.com/Risky-AR</p>
              <span>Lihat repositori →</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__name">Risky Ari Irawan</p>
        <p className="footer__copy">© 2025 · Dibuat dengan React JS</p>
      </div>
    </footer>
  );
}

/* ── Helpers ── */
function SectionLabel({ tag, title, accent }) {
  return (
    <div className="slabel">
      <span className="slabel__tag mono">// {tag}</span>
      <h2 className="slabel__title">
        {title} <em>{accent}</em>
      </h2>
    </div>
  );
}

function GithubIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.835 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.605-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.98-.399 3.003-.404 1.024.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.654 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.334-5.479 5.334.43.372.823 1.102.823 2.222v3.293c0 .314.192.683.801.577 4.765-1.589 8.199-6.084 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function WaIcon({ size = 24 }) {
  return (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
      alt="WhatsApp"
      width={size}
      height={size}
      style={{ borderRadius: "50%", objectFit: "cover" }}
    />
  );
}

function IgIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function MailIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
    </svg>
  );
}

/* ── Root ── */
export default function App() {
  const [active, setActive] = useState("beranda");

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.toLowerCase());
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { threshold: 0.35 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
