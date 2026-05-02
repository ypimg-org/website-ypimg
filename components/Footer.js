import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold text-blue-600">YPIMG</span>
            <p className="mt-4 text-gray-500 max-w-xs text-sm leading-relaxed">
              Yayasan Pendidikan Insan Mulia Gemilang berkomitmen memberikan pendidikan terbaik dan berkarakter untuk masa depan bangsa yang lebih cerah.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Navigasi</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/" className="text-sm text-gray-500 hover:text-blue-600">Beranda</Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="text-sm text-gray-500 hover:text-blue-600">Tentang Kami</Link>
              </li>
              <li>
                <Link href="/galeri" className="text-sm text-gray-500 hover:text-blue-600">Galeri</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">Kontak</h3>
            <ul className="mt-4 space-y-2">
              <li className="text-sm text-gray-500">
                Email: info@ypimg.org
              </li>
              <li className="text-sm text-gray-500">
                WhatsApp: +62 812-3456-7890
              </li>
              <li className="text-sm text-gray-500">
                Alamat: Jl. Pendidikan No. 123, Indonesia
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 flex justify-between items-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Yayasan Pendidikan Insan Mulia Gemilang. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {/* Social links placeholder */}
            <a href="#" className="text-gray-400 hover:text-blue-600">
              <span className="sr-only">Instagram</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.247 2.242 1.308 3.607.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.247-3.607 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.247-2.242-1.308-3.607-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.247 3.607-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.782.081-3.123.415-4.212 1.503-1.089 1.09-1.422 2.431-1.503 4.212-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.081 1.782.415 3.123 1.503 4.212 1.09 1.089 2.431 1.422 4.212 1.503 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.782-.081 3.123-.415 4.212-1.503 1.089-1.09 1.422-2.431 1.503-4.212.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.081-1.782-.415-3.123-1.503-4.212-1.09-1.089-2.431-1.422-4.212-1.503-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600">
              <span className="sr-only">Facebook</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
