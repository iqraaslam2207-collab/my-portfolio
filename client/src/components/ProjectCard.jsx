// Project image used in the dashboard list (upload, real screenshot, or private card).
import { projectImage } from '../lib/samples';

export function ProjectImage({ project, index = 0, className = '' }) {
  const img = projectImage(project, index);
  if (!img) return <span className={`r-private ${className}`}><span aria-hidden="true">🔒</span><small>Private client project</small></span>;
  return <img src={img} alt={project?.title || ''} loading="lazy" className={className} />;
}
