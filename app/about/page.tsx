import { getAuthors, getMetafieldValue } from '@/lib/cosmic'
import Link from 'next/link'

export const metadata = {
  title: "About | Autumn's Portfolio",
  description: 'About Autumn and the contributors to this site.',
}

export default async function AboutPage() {
  const authors = await getAuthors()

  return (
    <div className="container-narrow py-16">
      <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-3">
        About
      </p>
      <h1 className="text-5xl font-bold text-ink mb-6">About This Space</h1>
      <p className="text-xl text-gray-600 leading-relaxed mb-12">
        Welcome to Autumn's Portfolio — a curated home for my writing and creative work. 
        This site is where I share essays, stories, projects, and the things that inspire me. 
        Thank you for stopping by. 🍂
      </p>

      {authors.length > 0 && (
        <>
          <h2 className="text-3xl font-bold text-ink mb-6">Contributors</h2>
          <div className="space-y-6">
            {authors.map((author) => {
              const bio = getMetafieldValue(author.metadata?.bio)
              const profilePhoto = author.metadata?.profile_photo
              return (
                <Link
                  key={author.id}
                  href={`/authors/${author.slug}`}
                  className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-autumn-100 hover:border-autumn-300 transition-colors"
                >
                  {profilePhoto && (
                    <img
                      src={`${profilePhoto.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                      alt={author.title}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                      width={64}
                      height={64}
                    />
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-ink mb-1">{author.title}</h3>
                    {bio && <p className="text-gray-600 text-sm">{bio}</p>}
                  </div>
                </Link>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}