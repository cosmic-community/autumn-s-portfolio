// app/posts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) notFound()

  const featuredImage = post.metadata?.featured_image
  const content = getMetafieldValue(post.metadata?.content) || post.content || ''
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const tags = getMetafieldValue(post.metadata?.tags)
  const author = post.metadata?.author
  const category = post.metadata?.category

  return (
    <article>
      {featuredImage && (
        <div className="w-full h-[40vh] md:h-[60vh] overflow-hidden bg-autumn-50">
          <img
            src={`${featuredImage.imgix_url}?w=2000&h=1200&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover"
            width={1200}
            height={700}
          />
        </div>
      )}

      <div className="container-narrow py-12 md:py-16">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block text-sm font-semibold text-autumn-600 uppercase tracking-wider mb-4 hover:text-autumn-700"
          >
            {category.title}
          </Link>
        )}

        <h1 className="text-4xl md:text-6xl font-bold text-ink mb-6 leading-tight">
          {post.title}
        </h1>

        {excerpt && (
          <p className="text-xl text-gray-600 leading-relaxed mb-8 font-serif italic">
            {excerpt}
          </p>
        )}

        {author && (
          <div className="flex items-center gap-4 pb-8 mb-8 border-b border-autumn-100">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-12 h-12 rounded-full object-cover"
                width={48}
                height={48}
              />
            )}
            <div>
              <Link
                href={`/authors/${author.slug}`}
                className="font-semibold text-ink hover:text-autumn-600"
              >
                {author.title}
              </Link>
              <p className="text-sm text-gray-500">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        )}

        {content && (
          <div
            className="prose prose-lg max-w-none prose-headings:text-ink prose-a:text-autumn-600 prose-strong:text-ink"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {tags && (
          <div className="mt-12 pt-8 border-t border-autumn-100">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Tags
            </p>
            <div className="flex flex-wrap gap-2">
              {tags.split(',').map((tag, idx) => (
                <span
                  key={idx}
                  className="text-sm px-3 py-1 bg-autumn-50 text-autumn-700 rounded-full"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12">
          <Link
            href="/posts"
            className="text-autumn-600 hover:text-autumn-700 font-medium"
          >
            ← Back to all posts
          </Link>
        </div>
      </div>
    </article>
  )
}