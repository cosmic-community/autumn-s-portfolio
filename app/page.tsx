import Link from 'next/link'
import { getPosts, getProjects } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import ProjectCard from '@/components/ProjectCard'

export default async function HomePage() {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()])
  const recentPosts = posts.slice(0, 3)
  const featuredProjects = projects.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="container-content py-20 md:py-28">
        <div className="max-w-3xl">
          <p className="text-autumn-600 font-medium mb-4 text-sm uppercase tracking-wider">
            🍂 Welcome
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-ink mb-6 leading-tight">
            Hi, I'm Autumn.
            <br />
            <span className="text-autumn-600">Writer & Creator.</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            A space for my writing, creative projects, and everything in between. 
            Stories, essays, and the work I'm most proud of.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/posts"
              className="inline-flex items-center px-6 py-3 bg-autumn-600 text-white font-medium rounded-full hover:bg-autumn-700 transition-colors"
            >
              Read My Writing →
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center px-6 py-3 bg-white text-ink font-medium rounded-full border border-autumn-200 hover:border-autumn-400 transition-colors"
            >
              View Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Writing */}
      {recentPosts.length > 0 && (
        <section className="container-content py-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-2">
                Latest
              </p>
              <h2 className="text-4xl font-bold text-ink">Recent Writing</h2>
            </div>
            <Link
              href="/posts"
              className="text-autumn-600 hover:text-autumn-700 font-medium hidden md:inline-flex items-center gap-1"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="container-content py-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-2">
                Selected Work
              </p>
              <h2 className="text-4xl font-bold text-ink">Featured Projects</h2>
            </div>
            <Link
              href="/projects"
              className="text-autumn-600 hover:text-autumn-700 font-medium hidden md:inline-flex items-center gap-1"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}