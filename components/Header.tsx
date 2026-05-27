import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-autumn-100">
      <div className="container-content py-5">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🍂</span>
            <span className="text-xl font-bold tracking-tight text-ink group-hover:text-autumn-600 transition-colors">
              Autumn's Portfolio
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-ink hover:text-autumn-600 transition-colors">
              Home
            </Link>
            <Link href="/posts" className="text-sm font-medium text-ink hover:text-autumn-600 transition-colors">
              Writing
            </Link>
            <Link href="/projects" className="text-sm font-medium text-ink hover:text-autumn-600 transition-colors">
              Projects
            </Link>
            <Link href="/categories" className="text-sm font-medium text-ink hover:text-autumn-600 transition-colors">
              Categories
            </Link>
            <Link href="/about" className="text-sm font-medium text-ink hover:text-autumn-600 transition-colors">
              About
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}