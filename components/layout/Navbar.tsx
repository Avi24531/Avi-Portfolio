import Link from 'next/link';

export function Navbar() {
  return (
    <nav
      className="sticky top-0 w-full backdrop-blur-md bg-white/80 border-b border-gray-100"
      style={{ zIndex: 9999 }} /* Explicit high z-index — no page content should ever render above this */
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight text-gray-900">
          Avi.
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/work" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
            Work
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
            Contact
          </Link>
        </div>

        {/* CTA */}
        <Link
          href="/contact"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors shadow-sm"
        >
          Book a Call
        </Link>
      </div>
    </nav>
  );
}
