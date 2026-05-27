// app/projects/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProject, getMetafieldValue } from '@/lib/cosmic'

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProject(slug)

  if (!project) notFound()

  const featuredImage = project.metadata?.featured_image
  const description = getMetafieldValue(project.metadata?.description)
  const projectUrl = getMetafieldValue(project.metadata?.project_url)
  const technologies = getMetafieldValue(project.metadata?.technologies)
  const completionDate = getMetafieldValue(project.metadata?.completion_date)
  const projectTitle = getMetafieldValue(project.metadata?.project_title) || project.title

  return (
    <article>
      {featuredImage && (
        <div className="w-full h-[40vh] md:h-[60vh] overflow-hidden bg-autumn-50">
          <img
            src={`${featuredImage.imgix_url}?w=2000&h=1200&fit=crop&auto=format,compress`}
            alt={projectTitle}
            className="w-full h-full object-cover"
            width={1200}
            height={700}
          />
        </div>
      )}

      <div className="container-narrow py-12 md:py-16">
        <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-3">
          Project
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6 leading-tight">
          {projectTitle}
        </h1>

        {description && (
          <p className="text-xl text-gray-600 leading-relaxed mb-8">{description}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8 mb-8 border-b border-autumn-100">
          {technologies && (
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {technologies.split(',').map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-sm px-3 py-1 bg-autumn-50 text-autumn-700 rounded-full"
                  >
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
          {completionDate && (
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Completed
              </p>
              <p className="text-ink">
                {new Date(completionDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                })}
              </p>
            </div>
          )}
        </div>

        {projectUrl && (
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-autumn-600 text-white font-medium rounded-full hover:bg-autumn-700 transition-colors mb-12"
          >
            Visit Project →
          </a>
        )}

        {project.content && (
          <div
            className="prose prose-lg max-w-none prose-headings:text-ink prose-a:text-autumn-600"
            dangerouslySetInnerHTML={{ __html: project.content }}
          />
        )}

        <div className="mt-12">
          <Link
            href="/projects"
            className="text-autumn-600 hover:text-autumn-700 font-medium"
          >
            ← Back to all projects
          </Link>
        </div>
      </div>
    </article>
  )
}