import { InlineArrow } from './Art.jsx'
import Shot from './Shot.jsx'

export default function ProjectCard({ project }) {
  return (
    <a className="project-card" href={`/projects/${project.slug}`}>
      <div className="image-frame"><Shot k={project.cover} alt="" /></div>
      <h3 className="type-h3">{project.name}<span aria-hidden="true"><InlineArrow direction="up-right" /></span></h3>
      <p className="type-large">{project.title}</p>
    </a>
  )
}
