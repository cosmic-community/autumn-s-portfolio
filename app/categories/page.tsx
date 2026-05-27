import Link from 'next/link'
import { getCategories } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export const metadata = {
  title: "Categories | Autumn's Portfolio",
  description: 'Browse posts by category.',
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="container-content py-16">
      <div className="max-w-3xl mb-12">
        <p className="text-autumn-600 font-medium text-sm uppercase tracking-wider mb-3">
          Browse
        </p>
        <h1 className="text-5xl font-bold text-ink mb-4">Categories</h1>
        <p className="text-xl text-gray-600">
          Explore writing organized by topic and theme.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-600">No categories yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const description = getMetafieldValue(category.metadata?.description)
            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group block p-8 bg-white rounded-2xl border border-autumn-100 hover:border-autumn-300 hover:shadow-lg transition-all"
              >
                <h2 className="text-2xl font-bold text-ink mb-2 group-hover:text-autumn-600 transition-colors">
                  {category.title}
                </h2>
                {description && (
                  <p className="text-gray-600">{description}</p>
                )}
                <p className="mt-4 text-autumn-600 font-medium text-sm">View posts →</p>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}