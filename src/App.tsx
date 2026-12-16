import { useCallback, useState } from 'react'
import { projects, links, aboutContent } from './data/projects'
import type { ShowcaseProject } from './data/projects'
import { ProjectModal } from './components/ProjectModal'
import { Contact } from './components/Contact'
import { BackgroundSquares } from './components/BackgroundSquares'
import { IntroReveal } from './components/IntroReveal'
import './redesign.css'

type SelectedDetail = { project: ShowcaseProject; trigger: HTMLElement }
const featuredIds = ['gestion', 'despues-dividimos', 'mis-horitas', 'log-api']
const academicIds = ['fitlogic', 'bookspace']
const showcase = projects.filter((p): p is ShowcaseProject => 'image' in p)
const featured = featuredIds.map(id => showcase.find(p => p.id === id)).filter((p): p is ShowcaseProject => Boolean(p))
const academic = academicIds.map(id => showcase.find(p => p.id === id)).filter((p): p is ShowcaseProject => Boolean(p))
const internship = showcase.find(p => p.id === 'nexo-kinetics')

export default function App() {
  const [detail, setDetail] = useState<SelectedDetail | null>(null)
  const [contactTrigger, setContactTrigger] = useState<HTMLElement | null>(null)
  const closeDetail = useCallback(() => setDetail(null), [])
  const closeContact = useCallback(() => setContactTrigger(null), [])
  const overlayOpen = Boolean(detail || contactTrigger)
  const open = (project: ShowcaseProject, trigger: HTMLElement) => setDetail({ project, trigger })

  return <>
    <div id="inicio" className="page portfolio-page" inert={overlayOpen}>
      <BackgroundSquares />
      <header className="site-header shell portfolio-header">
        <a className="brand" href="#inicio" aria-label="Bruno Sánchez, inicio">Bruno Sánchez<span className="brand-dot">.</span></a>
        <nav className="portfolio-nav" aria-label="Navegación principal">
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#academicos">Académicos</a>
          <a href="#sobre-mi">Sobre mí</a>
          <button type="button" onClick={e => setContactTrigger(e.currentTarget)}>Contacto</button>
        </nav>
      </header>

      <main className="shell portfolio-main">
        <section className="portfolio-hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="portfolio-kicker"><span className="status-pulse" /> BRUNO SÁNCHEZ / DESARROLLO DE SOFTWARE</p>
            <h1 id="hero-title">Hola, soy Bruno. Desarrollo software.</h1>
            <p className="hero-description">Estudio Ingeniería en Informática y me enfoco en desarrollo backend. Acá comparto los sistemas, aplicaciones y APIs que construí, además de mi experiencia profesional.</p>
            <div className="hero-actions">
              <a className="button-lime" href="#proyectos">Explorar proyectos</a>
              
            </div>
            <p className="hero-stack">TypeScript · Node.js · PostgreSQL · Prisma · C# / .NET</p>
          </div>
          <div className="hero-project" aria-label="Proyecto destacado">
            <div className="hero-project-top"><span>PROYECTO DESTACADO</span><span>WINDOWS + ANDROID</span></div>
            <div className="hero-project-image"><img src={showcase.find(p => p.id === 'gestion')?.image} alt="Vista previa del sistema Gestión 2.0" /></div>
            <div className="hero-project-bottom"><div><strong>Gestión 2.0</strong><p>Migración y desarrollo de un sistema de gestión con sincronización entre dispositivos.</p></div><a href="#proyectos" aria-label="Ver Gestión 2.0 en proyectos">Ver proyecto</a></div>
          </div>
        </section>

        <section id="proyectos" className="portfolio-section" aria-labelledby="projects-heading">
          <div className="section-heading"><div><p className="section-index">01 / TRABAJO SELECCIONADO</p><h2 id="projects-heading">Software que desarrollé.</h2></div><p>Productos propios y soluciones técnicas. Cada uno representa un problema distinto, decisiones de arquitectura y trabajo concreto.</p></div>
          <div className="featured-grid">
            {featured.map((project, index) => <article key={project.id} role="button" tabIndex={0} aria-label={`Ver detalles de ${project.title}`} onClick={e => { if ((e.target as HTMLElement).closest("a,button")) return; open(project, e.currentTarget) }} onKeyDown={e => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(project, e.currentTarget) } }} className={`feature-card feature-${project.id} ${index === 0 ? 'feature-lead' : ''}`}>
              <div className={`feature-visual media-${project.imageTheme}`}><img src={project.id === 'mis-horitas' ? `${import.meta.env.BASE_URL}assets/horitas/mis-horitas-1.webp` : project.image} alt={project.id === 'mis-horitas' ? 'Pantalla real de Mis Horitas con registro de jornada en iPhone' : project.imageAlt} loading={index === 0 ? 'eager' : 'lazy'} /></div>
              <div className="feature-content">
                <div className="feature-meta"><span>{project.category}</span></div>
                <h3>{project.title}</h3><p>{project.description}</p>
                <div className="feature-actions">
                  <button type="button" onClick={e => open(project, e.currentTarget)}>Ver detalles</button>
                  {project.primary.kind === 'external' && <a href={project.primary.url} target="_blank" rel="noopener noreferrer">Abrir demo</a>}
                  {project.repository && <a href={project.repository} target="_blank" rel="noopener noreferrer">Código</a>}
                </div>
              </div>
            </article>)}
          </div>
        </section>

        <section id="experiencia" className="portfolio-section experience-section" aria-labelledby="experience-heading">
          <div className="section-heading"><div><p className="section-index">02 / EXPERIENCIA</p><h2 id="experience-heading">Experiencia en un equipo.</h2></div></div>
          <div className="experience-panel" role="button" tabIndex={0} aria-label="Ver detalles de la pasantía en Nexo Kinetics" onClick={e => { if (!internship || (e.target as HTMLElement).closest("a,button")) return; open(internship, e.currentTarget) }} onKeyDown={e => { if (internship && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(internship, e.currentTarget) } }}><div className="experience-photo"><img src="https://www.nexokinetics.com/logoExpandedV3.png" alt="Logotipo oficial de Nexo Kinetics" loading="lazy" /></div><div><p className="section-index">PASANTÍA DE DESARROLLO DE SOFTWARE · HASTA EL 08/12/2026</p><h3>Nexo Kinetics</h3><p>Durante mi pasantía trabajé sobre una aplicación existente: analicé código, revisé funcionalidades, realicé pruebas y evalué mejoras de rendimiento en un producto real.</p></div>{internship && <button type="button" onClick={e => open(internship, e.currentTarget)}>Conocer mi experiencia</button>}</div>
        </section>

        <section id="academicos" className="portfolio-section" aria-labelledby="academic-heading">
          <div className="section-heading"><div><p className="section-index">03 / FORMACIÓN EN PRÁCTICA</p><h2 id="academic-heading">Proyectos académicos.</h2></div><p>Experiencias de aprendizaje y trabajo en equipo, separadas de mis productos personales.</p></div>
          <div className="academic-grid">{academic.map(project => <article className="academic-card" key={project.id} role="button" tabIndex={0} aria-label={`Ver detalles de ${project.title}`} onClick={e => { if ((e.target as HTMLElement).closest("a,button")) return; open(project, e.currentTarget) }} onKeyDown={e => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(project, e.currentTarget) } }}><div className={`academic-image media-${project.imageTheme}`}><img src={project.image} alt={project.imageAlt} loading="lazy" /></div><div><p className="section-index">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><button type="button" onClick={e => open(project, e.currentTarget)}>Ver detalles</button></div></article>)}</div>
        </section>

        <section id="sobre-mi" className="portfolio-section about-section" aria-labelledby="about-heading"><div><p className="section-index">04 / SOBRE MÍ</p><h2 id="about-heading">Cómo trabajo y qué estoy aprendiendo.</h2></div><div className="about-copy"><p>{aboutContent.education} Me especializo en desarrollo backend y disfruto entender cómo funcionan los sistemas por dentro: modelado de datos, reglas de negocio, APIs y pruebas.</p><p>Combino proyectos propios con experiencia de pasantía. Busco seguir creciendo dentro de un equipo de ingeniería, aportar soluciones y aprender de problemas reales.</p><a href={links.cvPdf} target="_blank" rel="noopener noreferrer">Consultar currículum</a></div></section>
      </main>

      <footer className="portfolio-footer"><div className="shell footer-inner"><div><p className="section-index">¿CONSTRUIMOS ALGO?</p><h2>Hablemos<span>.</span></h2><a href={links.email}>brnosnchez@gmail.com</a></div><div className="footer-links"><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/bruno-sanchez-64b2983b3/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={links.cvPdf} target="_blank" rel="noopener noreferrer">Currículum</a><small>Bruno Sánchez · Villa Allende, Córdoba</small></div></div></footer>
    </div>
    {detail && <ProjectModal project={detail.project} trigger={detail.trigger} onClose={closeDetail} />}
    {contactTrigger && <Contact trigger={contactTrigger} onClose={closeContact} />}
    <IntroReveal />
  </>
}
