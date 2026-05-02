import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/hero.png"
          alt="YPIMG Foundation"
          fill
          className="object-cover brightness-[0.7]"
          priority
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
            Membangun Karakter, <br />
            <span className="text-blue-400">Mencerdaskan Bangsa</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Yayasan Pendidikan Insan Mulia Gemilang hadir untuk memberikan pendidikan berkualitas yang berlandaskan nilai-nilai luhur dan inovasi berkelanjutan.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tentang-kami"
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/25"
            >
              Tentang Kami
            </Link>
            <Link
              href="/galeri"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all"
            >
              Lihat Kegiatan
            </Link>
          </div>
        </div>
      </section>

      {/* Profile Brief */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Profil Singkat</h2>
          <div className="mt-8 max-w-3xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed">
              Yayasan Pendidikan Insan Mulia Gemilang (YPIMG) adalah lembaga non-profit yang berdedikasi pada pengembangan sumber daya manusia melalui jalur pendidikan formal dan non-formal. Kami percaya bahwa setiap individu memiliki potensi untuk menjadi insan yang mulia dan gemilang.
            </p>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Visi Kami</h2>
              <p className="mt-4 text-xl text-blue-600 font-medium">
                "Menjadi lembaga pendidikan terdepan dalam membentuk generasi yang cerdas secara intelektual dan mulia secara karakter."
              </p>
            </div>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-gray-900">Misi Kami</h2>
              <ul className="space-y-4">
                {[
                  "Menyelenggarakan pendidikan yang berkualitas dan terjangkau.",
                  "Mengintegrasikan nilai-nilai karakter dalam setiap proses pembelajaran.",
                  "Mendorong inovasi dan kreativitas di lingkungan pendidikan.",
                  "Membangun kolaborasi yang harmonis dengan masyarakat dan stakeholder."
                ].map((misi, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{misi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Berita Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Berita Terbaru</h2>
              <p className="mt-2 text-gray-600 text-lg">Ikuti perkembangan dan kegiatan terbaru kami.</p>
            </div>
            <Link href="/berita" className="text-blue-600 font-semibold hover:underline hidden sm:block">
              Lihat Semua Berita &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                  {/* Image placeholder */}
                </div>
                <div className="mt-6">
                  <p className="text-sm text-blue-600 font-semibold uppercase tracking-wider">Kegiatan</p>
                  <h3 className="mt-2 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    Judul Berita atau Kegiatan Yayasan {item}
                  </h3>
                  <p className="mt-3 text-gray-600 line-clamp-2">
                    Penjelasan singkat mengenai kegiatan yang telah dilakukan oleh yayasan untuk memberikan gambaran bagi pembaca.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
