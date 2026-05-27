// app/authors/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAuthor, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthor(slug)

  if (!author) notFound()

  const posts = await getPostsByAuthor(author.id)
  const bio = getMetafieldValue(author.metadata?.bio)
  const twitter = getMetafieldValue(author.metadata?.twitter)
  const website = getMetafieldValue(author.metadata?.website)
  const profilePhoto = author.metadata?.profile_photo

  return (
    <div className="container-content py-16">
      <div className="max-w-3xl mb-12 flex items-start gap-6">
        {profilePhoto && (
          <img
            src={`${profilePhoto.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
            alt={author.title}
            className="w-24 h-24 rounded-full object-cover flex-shrink-0"
            width={96}
            height={96}
          />
        )}
        <div>
          <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-2">
            Author
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-3">{author.title}</h1>
          {bio && <p className="text-lg text-gray-600 mb-4">{bio}</p>}
          <div className="flex gap-4">
            {twitter && (
              <a
                href={`https://twitter.com/${twitter.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-autumn-600 hover:text-autumn-700 text-sm font-medium"
              >
                Twitter
              </a>
            )}
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-autumn-600 hover:text-autumn-700 text-sm font-medium"
              >
                Website
              </a>
            )}
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-ink mb-6">Posts by {author.title}</h2>

      {posts.length === 0 ? (
        <p className="text-gray-600">No posts yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <div className="mt-12">
        <Link href="/" className="text-autumn-600 hover:text-autumn-700 font-medium">
          ← Back home
        </Link>
      </div>
    </div>
  )
}