import { getPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: "Writing | Autumn's Portfolio",
  description: 'Essays, stories, and reflections.',
}

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <div className="container-content py-16">
      <div className="max-w-3xl mb-12">
        <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-3">
          Writing
        </p>
        <h1 className="text-5xl font-bold text-ink mb-4">All Posts</h1>
        <p className="text-xl text-gray-600">
          A collection of essays, stories, and reflections on the things that move me.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-600">No posts yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}