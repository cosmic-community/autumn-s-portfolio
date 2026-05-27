import Link from 'next/link'
import type { Project } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProjectCard({ project }: { project: Project }) {
  const featuredImage = project.metadata?.featured_image
  const description = getMetafieldValue(project.metadata?.description)
  const technologies = getMetafieldValue(project.metadata?.technologies)
  const projectTitle = getMetafieldValue(project.metadata?.project_title) || project.title

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-autumn-100">
        {featuredImage && (
          <div className="aspect-[4/3] overflow-hidden bg-autumn-50">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={projectTitle}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              width={400}
              height={300}
            />
          </div>
        )}
        <div className="p-6">
          <h3 className="text-xl font-bold text-ink mb-2 group-hover:text-autumn-600 transition-colors">
            {projectTitle}
          </h3>
          {description && (
            <p className="text-gray-600 text-sm line-clamp-2 mb-4">{description}</p>
          )}
          {technologies && (
            <div className="flex flex-wrap gap-2">
              {technologies.split(',').slice(0, 3).map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs px-3 py-1 bg-autumn-50 text-autumn-700 rounded-full"
                >
                  {tech.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}