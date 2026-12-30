import { Contours } from './Contours'
import type { FeaturedProject } from '../content/site'

export function ProjectPreview({ project }: { project: FeaturedProject }) {
  return (
    <div className="work-frame">
      <Contours className="work-contours" />
      <div className="work-reel">
        {project.reel && (
          <video src={project.reel} aria-label={project.name + ' showcase reel'}
            controls playsInline preload="metadata" />
        )}
      </div>
    </div>
  )
}
