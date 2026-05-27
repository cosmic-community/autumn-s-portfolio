export default function Footer() {
  return (
    <footer className="border-t border-autumn-100 bg-cream mt-20">
      <div className="container-content py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Autumn's Portfolio. All rights reserved.
          </p>
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <span>Made with</span>
            <span className="text-autumn-500">🍂</span>
            <span>and words</span>
          </p>
        </div>
      </div>
    </footer>
  )
}