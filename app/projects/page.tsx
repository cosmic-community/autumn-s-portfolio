import { getProjects } from '@/lib/cosmic'
import ProjectCard from '@/components/ProjectCard'

export const metadata = {
  title: "Projects | Autumn's Portfolio",
  description: 'Selected creative work and projects.',
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="container-content py-16">
      <div className="max-w-3xl mb-12">
        <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-3">
          Portfolio
        </p>
        <h1 className="text-5xl font-bold text-ink mb-4">Projects</h1>
        <p className="text-xl text-gray-600">
          A selection of creative work, collaborations, and projects I've built and contributed to.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-600">No projects yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}