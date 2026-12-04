import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "./firebase";
import {
  FaGithub,
  FaLinkedinIn,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaArrowsRotate,
  FaDatabase,
  FaRegEnvelope,
  FaRegCopy,
  FaCheck,
} from "react-icons/fa6";
import {
  SiJavascript,
  SiSpringboot,
  SiMysql,
  SiFirebase,
  SiReact,
  SiBootstrap,
  SiSass,
  SiGit,
  SiThymeleaf,
  SiVite,
} from "react-icons/si";

const EMAIL = "lucasbarrios081@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/lucas-barrios-bbab13240";
const GITHUB = "https://github.com/LucasBarrios064";

const SERVICES = [
  [
    "Aplicaciones en Java",
    "Programación orientada a objetos, lógica de negocio y código ordenado y mantenible.",
  ],
  ["APIs con Spring Boot", "Servicios REST conectados a bases de datos MySQL."],
  [
    "Bases de datos",
    "Diseño de tablas, consultas SQL y gestión de datos con MySQL y Firebase.",
  ],
  [
    "Interfaces con React",
    "Frontends claros y responsivos que consumen tus APIs.",
  ],
];
const TECH = [
  ["Lenguajes", ["Java", "JavaScript"]],
  ["Backend", ["Spring Boot"]],
  ["Bases de datos", ["MySQL", "Firebase"]],
  ["Frontend", ["React.js", "HTML5", "CSS3", "Bootstrap", "SCSS"]],
  ["Herramientas", ["Git", "GitHub", "Metodologías ágiles"]],
];
const ICONS = {
  Java: FaJava,
  JavaScript: SiJavascript,
  "Spring Boot": SiSpringboot,
  MySQL: SiMysql,
  Firebase: SiFirebase,
  "React.js": SiReact,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  Bootstrap: SiBootstrap,
  SCSS: SiSass,
  Git: SiGit,
  GitHub: FaGithub,
  "Metodologías ágiles": FaArrowsRotate,
  Spring: SiSpringboot,
  Springboot: SiSpringboot,
  React: SiReact,
  JS: SiJavascript,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  Thymeleaf: SiThymeleaf,
  Vite: SiVite,
  localStorage: FaDatabase,
};
const ICONS_LC = Object.fromEntries(
  Object.entries(ICONS).map(([k, v]) => [k.toLowerCase(), v]),
);
const safeUrl = (u) => (/^https?:\/\//.test(u || "") ? u : null);

function Tag({ name }) {
  const Icon = ICONS_LC[name.trim().toLowerCase()];
  return (
    <span className="t">
      {Icon && <Icon aria-hidden="true" />}
      {name}
    </span>
  );
}

function resizeImage(file, maxSize = 900, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = reject;
    img.src = url;
  });
}

function Login({ onDone }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  async function submit(e) {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      onDone();
    } catch {
      setErr("Email o contraseña incorrectos");
    }
  }
  return (
    <form id="admin" className="panel open" onSubmit={submit}>
      <h3>Ingresar como administrador</h3>
      <div className="row" style={{ marginTop: "1rem" }}>
        <label>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            required
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
        </label>
      </div>
      <p style={{ margin: "1rem 0 0" }}>
        <button className="primary" type="submit">
          Ingresar
        </button>
        <span className="status" role="alert">
          {err}
        </span>
      </p>
    </form>
  );
}

const EMPTY = { title: "", desc: "", tags: "", demo: "", repo: "" };

function ProjectForm() {
  const [f, setF] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      let image = "";
      if (file) image = await resizeImage(file);
      await addDoc(collection(db, "projects"), {
        title: f.title.trim(),
        desc: f.desc.trim(),
        tags: f.tags
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        demo: f.demo.trim(),
        repo: f.repo.trim(),
        image,
        createdAt: serverTimestamp(),
      });
      setF(EMPTY);
      setFile(null);
      setMsg("Publicado");
    } catch (err) {
      setMsg("Error: " + err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="panel" onSubmit={submit}>
      <h3>Agregar proyecto</h3>
      <div className="row" style={{ marginTop: "1rem" }}>
        <label>
          Título
          <input
            required
            maxLength={40}
            value={f.title}
            onChange={set("title")}
          />
        </label>
        <label>
          Tecnologías (separadas por coma)
          <input
            value={f.tags}
            onChange={set("tags")}
            placeholder="Java, Spring Boot, MySQL"
          />
        </label>
        <label className="full">
          Descripción
          <textarea
            rows={2}
            required
            maxLength={140}
            value={f.desc}
            onChange={set("desc")}
          />
        </label>
        <label>
          Link al demo (opcional)
          <input
            value={f.demo}
            onChange={set("demo")}
            placeholder="https://…"
          />
        </label>
        <label>
          Link al repositorio
          <input
            value={f.repo}
            onChange={set("repo")}
            placeholder="https://github.com/…"
          />
        </label>
        <label className="full">
          Imagen (opcional)
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0] || null)}
          />
        </label>
      </div>
      <p style={{ margin: "1rem 0 0" }}>
        <button className="primary" type="submit" disabled={busy}>
          {busy ? "Publicando…" : "Publicar proyecto"}
        </button>
        <span className="status" role="status">
          {msg}
        </span>
      </p>
    </form>
  );
}

function ProjectCard({ p, admin, side, open, onToggle }) {
  const demo = safeUrl(p.demo);
  const repo = safeUrl(p.repo);
  const initial = p.title.charAt(0).toUpperCase();
  const onCardClick = (e) => {
    if (e.target.closest("a, button")) return;
    onToggle();
  };
  return (
    <div className={`cell ${side}${open ? " open" : ""}`}>
      <article className="proj" onClick={onCardClick}>
        <button
          type="button"
          className="toggle"
          aria-expanded={open}
          aria-label={`${open ? "Cerrar" : "Ver más de"} ${p.title}`}
          onClick={onToggle}
        >
          +
        </button>
        <div className="pa">
          <div className="ph">
            {p.image ? (
              <img src={p.image} alt={p.title} />
            ) : (
              <span className="ini" aria-hidden="true">
                {initial}
              </span>
            )}
          </div>
          <h3 className="h">{p.title}</h3>
          <p>{p.desc}</p>
          <div>
            {(p.tags || []).map((t) => (
              <Tag key={t} name={t} />
            ))}
          </div>
          <div className="links">
            {repo && (
              <a
                className="b b1"
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Código
              </a>
            )}
            {demo && (
              <a
                className="b b2"
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver demo
              </a>
            )}
            {admin && (
              <button
                className="del"
                type="button"
                onClick={() => deleteDoc(doc(db, "projects", p.id))}
              >
                Eliminar
              </button>
            )}
          </div>
        </div>
        <div className="pb" aria-hidden="true">
          <div className="big">
            {p.image ? (
              <img src={p.image} alt="" />
            ) : (
              <span className="ini">{initial}</span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <div className="mailbox">
      <FaRegEnvelope aria-hidden="true" />
      <span>{EMAIL}</span>
      <button
        type="button"
        className="copy-btn"
        onClick={copy}
        aria-label={copied ? "Email copiado" : "Copiar email"}
      >
        {copied ? <FaCheck /> : <FaRegCopy />}
      </button>
    </div>
  );
}

function ContactForm() {
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `Contacto desde tu portfolio - ${f.get("nombre")}`;
    const body = `${f.get("mensaje")}\n\n${f.get("nombre")} (${f.get("email")})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="cform" onSubmit={send}>
      <div className="row">
        <input name="nombre" placeholder="Nombre" aria-label="Nombre" required />
        <input
          name="email"
          type="email"
          placeholder="Email"
          aria-label="Email"
          required
        />
      </div>
      <textarea
        name="mensaje"
        rows="6"
        placeholder="Mensaje"
        aria-label="Mensaje"
        required
      />
      <button className="b b-lilac" type="submit">
        Enviar mensaje
      </button>
    </form>
  );
}

export default function App() {
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => onAuthStateChanged(auth, setUser), []);
  useEffect(() => {
    document.body.classList.toggle("admin", !!user);
  }, [user]);
  useEffect(() => {
    const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (s) =>
      setProjects(s.docs.map((d) => ({ id: d.id, ...d.data() }))),
    );
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const check = () => {
      const open = window.location.hash === "#admin";
      setShowLogin(open);
      if (open)
        setTimeout(
          () =>
            document
              .getElementById("admin")
              ?.scrollIntoView({ behavior: "smooth" }),
          150,
        );
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  return (
    <>
      <div className={`site-nav${scrolled ? " scrolled" : ""}`}>
        <div className="w">
          <nav>
            <div className="logo">
              <span>{"LB"}</span>
            </div>
            <span className="mail">{EMAIL}</span>
            <ul>
              <li>
                <a href="#inicio">Inicio</a>
              </li>
              <li>
                <a href="#proyectos">Proyectos</a>
              </li>
              <li>
                <a href="#servicios">Servicios</a>
              </li>
              <li>
                <a href="#trayectoria">Trayectoria</a>
              </li>
              <li>
                <a href="#contacto">Contacto</a>
              </li>
            </ul>
            {user && (
              <button
                className="b-light"
                type="button"
                onClick={() => signOut(auth)}
              >
                Salir del admin
              </button>
            )}
            <a className="b b-lilac" href="#contacto">
              Contratame
            </a>
          </nav>
        </div>
      </div>

      <header className="hero" id="inicio">
        <img className="globe" src="/mundo.svg" alt="" aria-hidden="true" />
        <div className="w">
          <div>
            <p className="where">Zárate, Buenos Aires</p>
            <h1 className="h">
              Lucas
              <br />
              Barrios
            </h1>
            <p className="h role">
              Desarrollador
              <br />
              de Software
            </p>
            <p className="lead">
              Técnico Superior en Desarrollo de Software. Diseño y programo
              aplicaciones y APIs desde la base de datos hasta la interfaz de usuario.
            </p>
            <div className="acts">
              <a className="b b-lilac" href="#proyectos">
                Ver proyectos
              </a>
              <a className="b b-solid" href="/CV-Lucas-Barrios.pdf" download>
                Descargar CV
              </a>
              <a
                className="b b-ghost soc"
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                className="b b-ghost soc"
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </div>
          <div className="photo">
            <img src="/foto.jpg" alt="Lucas Barrios" />
          </div>
        </div>
      </header>

      <section id="servicios">
        <div className="w">
          <h2 className="h">Qué puedo hacer por vos</h2>
          <h3 className="sub">
            Desde la idea hasta la aplicación funcionando: lógica, datos e interfaz en un solo lugar.
          </h3>
          <div className="svc">
            {SERVICES.map(([t, d], i) => (
              <div
                key={t}
                className={i === active ? "on" : ""}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <h3 className="h">{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="proyectos" className="alt">
        <div className="w">
          <h2 className="h">Proyectos</h2>
          <h3 className="sub">
            Proyectos que realicé durante mi formación y experiencia profesional. Cada uno cuenta con su link a GitHub y demo para probarlos.
          </h3>
          {showLogin && !user && (
            <Login
              onDone={() => {
                setShowLogin(false);
                history.replaceState(null, "", window.location.pathname);
              }}
            />
          )}
          {user && <ProjectForm />}
          {projects.length === 0 && (
            <p className="empty">Todavía no hay proyectos cargados.</p>
          )}
          <div className="g">
            {projects.map((p, i) => (
              <ProjectCard
                key={p.id}
                p={p}
                admin={!!user}
                side={i % 2 === 0 ? "left" : "right"}
                open={openId === p.id}
                onToggle={() => setOpenId(openId === p.id ? null : p.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <h2 className="h">Tecnologías</h2>
          <h3 className="sub">
            Con lo que trabajo, y lo que sigo aprendiendo.
          </h3>
          <div className="stackgrid">
            {TECH.map(([grupo, items]) => (
              <div key={grupo} className="box">
                <b>{grupo}</b>
                <div>
                  {items.map((t) => (
                    <Tag key={t} name={t} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="alt" id="trayectoria">
        <div className="w two">
          <div>
            <h2 className="h">Experiencia</h2>
            <div className="box item">
              <i>Ene 2023 – Feb 2024</i>
              <b>Soporte técnico y gestión de datos</b>
              <span>
                Área de Cardiología · descarga y gestión de información de
                equipos médicos, bases de datos y soporte a usuarios
              </span>
            </div>
          </div>
          <div>
            <h2 className="h">Educación</h2>
            <div className="box item">
              <i>2023 – 2025</i>
              <b>Técnico Superior en Desarrollo de Software</b>
              <span>Instituto Superior de Formación Técnica N.º 195</span>
            </div>
            <div className="box item">
              <i>2020</i>
              <b>Desarrollo Web, JavaScript y React</b>
              <span>Coderhouse</span>
            </div>
            <div className="box item">
              <i>Egreso 2020</i>
              <b>Bachiller en Ciencias Naturales</b>
              <span>Instituto de Vanguardia</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contacto">
        <div className="w">
          <div>
            <p className="eyebrow">Contacto</p>
            <h2 className="h">¿Hablamos?</h2>
            <p className="cint">
              Estoy buscando mi primera posición como desarrollador junior. Si
              tenés un proyecto o una vacante, escribime.
            </p>
            <CopyEmail />
            <div className="crows">
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn aria-hidden="true" />
                LinkedIn
                <span className="arr" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" />
                GitHub
                <span className="arr" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
            <p className="loc">
              <i aria-hidden="true" />
              Zárate, Buenos Aires
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="sitefoot">
        <div className="w">
          <div className="ftop">
            <div>
              <strong>Lucas Barrios</strong>
              <small>Construido con React, Vite y Firebase</small>
            </div>
            <div className="flinks">
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" />
                GitHub
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn aria-hidden="true" />
                LinkedIn
              </a>
              <a href={`mailto:${EMAIL}`}>
                <FaRegEnvelope aria-hidden="true" />
                Email
              </a>
            </div>
            <a className="up" href="#inicio">
              Volver arriba <span aria-hidden="true">↑</span>
            </a>
          </div>
          <p className="fcopy">© 2026 Lucas Barrios</p>
        </div>
      </footer>
    </>
  );
}
