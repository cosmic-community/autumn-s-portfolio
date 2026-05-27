// app/categories/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategory, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) notFound()

  const posts = await getPostsByCategory(category.id)
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div className="container-content py-16">
      <div className="max-w-3xl mb-12">
        <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-3">
          Category
        </p>
        <h1 className="text-5xl font-bold text-ink mb-4">{category.title}</h1>
        {description && <p className="text-xl text-gray-600">{description}</p>}
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-600">No posts in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <div className="mt-12">
        <Link href="/categories" className="text-autumn-600 hover:text-autumn-700 font-medium">
          ← All categories
        </Link>
      </div>
    </div>
  )
}