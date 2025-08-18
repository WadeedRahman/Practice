export default function NavBar() {
  return (
    <div className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
      <div className="max-w-5xl mx-auto px-5 py-3 flex items-center gap-4">
        <a href="/" className="text-lg font-bold text-gray-900">Navryt</a>
        <div className="flex items-center gap-3 text-sm">
          <a href="/" className="text-gray-700 hover:text-blue-600">Home</a>
          <a href="/about" className="text-gray-700 hover:text-blue-600">About</a>
        </div>
      </div>
    </div>
  )
}
