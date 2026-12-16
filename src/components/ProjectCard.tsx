import type { MouseEvent } from 'react'
import type { Project, ShowcaseProject } from '../data/projects'
import { AboutCard } from './AboutCard'
import { CVCard } from './CVCard'
import { ExternalIcon } from './Icons'

type ProjectCardProps = {
  project: Project
  interactive: boolean
  priority?: boolean
  onOpenDetails: (project: ShowcaseProject, trigger: HTMLElement) => void
}

export function ProjectCard({ project, interactive, priority = false, onOpenDetails }: ProjectCardProps) {
  if (project.id === 'about') return <AboutCard active={interactive} />
  if (project.id === 'cv') return <CVCard interactive={interactive} />
  const showcaseProject = project

  function openDetails(event: MouseEvent<HTMLButtonElement>) {
    onOpenDetails(showcaseProject, event.currentTarget)
  }

  return (
    <>
      <div className={`media-frame media-${project.imageTheme}`}>
        {project.image ? <img
          className="project-image"
          src={project.image}
          alt={project.imageAlt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
        /> : <div style={{ minHeight: '14rem', width: '100%', height: '100%', display: 'grid', placeContent: 'center', textAlign: 'center', padding: '2rem', background: '#151b24', color: '#f3f7fb' }}><h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', margin: '0 0 0.6rem' }}>{project.title}</h2><p style={{ maxWidth: '28rem', margin: '0 auto', color: '#bac9da' }}>{project.description}</p></div>}
      </div>
      <div className="slide-info">
        <div className="slide-heading">
          <h2>{project.title}</h2>
          <p>{project.category}</p>
        </div>
        <div className="slide-actions">
          {project.primary.kind === 'external' ? (
            <a className="primary-action" href={project.primary.url} target="_blank" rel="noopener noreferrer" tabIndex={interactive ? 0 : -1}>
              {project.primary.label} <ExternalIcon />
            </a>
          ) : (
            <button className="secondary-action project-about-action" type="button" onClick={openDetails} tabIndex={interactive ? 0 : -1}>
              {project.primary.label}
            </button>
          )}
          {project.primary.kind === 'external' && project.details && (
            <button className="secondary-action project-about-action" type="button" onClick={openDetails} tabIndex={interactive ? 0 : -1}>
              Sobre el proyecto
            </button>
          )}
          {project.repository && (
            <a className="secondary-action" href={project.repository} target="_blank" rel="noopener noreferrer" tabIndex={interactive ? 0 : -1}>GitHub</a>
          )}
          {project.secondary && (
            <a className="secondary-action" href={project.secondary.url} target="_blank" rel="noopener noreferrer" tabIndex={interactive ? 0 : -1}>{project.secondary.label}</a>
          )}
        </div>
      </div>
    </>
  )
}
