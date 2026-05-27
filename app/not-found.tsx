import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-content py-32 text-center">
      <p className="text-6xl mb-4">🍂</p>
      <h1 className="text-4xl font-bold text-ink mb-4">Page Not Found</h1>
      <p className="text-lg text-gray-600 mb-8">
        The page you're looking for has drifted away with the autumn leaves.
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-6 py-3 bg-autumn-600 text-white font-medium rounded-full hover:bg-autumn-700 transition-colors"
      >
        Return Home
      </Link>
    </div>
  )
}