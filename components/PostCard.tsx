import Link from 'next/link'
import type { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PostCard({ post }: { post: Post }) {
  const featuredImage = post.metadata?.featured_image
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const category = post.metadata?.category
  const author = post.metadata?.author

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-autumn-100">
        {featuredImage && (
          <div className="aspect-[16/10] overflow-hidden bg-autumn-50">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              width={400}
              height={250}
            />
          </div>
        )}
        <div className="p-6">
          {category && (
            <span className="inline-block text-xs font-semibold text-autumn-600 uppercase tracking-wider mb-3">
              {category.title}
            </span>
          )}
          <h3 className="text-xl font-bold text-ink mb-2 group-hover:text-autumn-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
          {excerpt && (
            <p className="text-gray-600 text-sm line-clamp-3 mb-4">{excerpt}</p>
          )}
          {author && (
            <div className="flex items-center gap-3 pt-4 border-t border-autumn-100">
              {author.metadata?.profile_photo && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                  alt={author.title}
                  className="w-8 h-8 rounded-full object-cover"
                  width={32}
                  height={32}
                />
              )}
              <span className="text-sm text-gray-700">{author.title}</span>
            </div>
          )}
        </div>
      </article>
    </Link>
  )
}