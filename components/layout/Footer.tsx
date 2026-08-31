import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-200 mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-gray-500 hover:text-indigo-600">Home</Link></li>
              <li><Link href="/work" className="text-sm text-gray-500 hover:text-indigo-600">Work</Link></li>
              <li><Link href="/about" className="text-sm text-gray-500 hover:text-indigo-600">About</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-500 hover:text-indigo-600">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Connect</h3>
            <ul className="space-y-3">
              <li><a href="https://linkedin.com/in/avi-chaulagain-02b7bb37b" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-indigo-600">LinkedIn</a></li>
              <li><a href="https://x.com/avizhzf" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-indigo-600">Twitter</a></li>
              <li><a href="https://github.com/Avi24531" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-indigo-600">GitHub</a></li>
              <li><a href="https://mail.google.com/mail/?view=cm&fs=1&to=avi.wrkflow2@gmail.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-indigo-600">Email</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Project</h3>
            <ul className="space-y-3">
              <li><Link href="/contact" className="text-sm text-gray-500 hover:text-indigo-600">Hire Me</Link></li>
              <li><Link href="/#how-it-works" className="text-sm text-gray-500 hover:text-indigo-600">My Process</Link></li>
              <li><Link href="/#testimonials" className="text-sm text-gray-500 hover:text-indigo-600">Testimonials</Link></li>
              <li><Link href="/#faq" className="text-sm text-gray-500 hover:text-indigo-600">FAQ</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} Avi. All rights reserved.</p>
          <p className="text-sm text-gray-400 mt-4 md:mt-0">Designed & Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
