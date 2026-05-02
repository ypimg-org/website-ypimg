import Image from "next/image";

export default function GaleriPage() {
  const images = [
    {
      src: "/gallery-1.png",
      title: "Kegiatan Belajar Mengajar",
      category: "Pendidikan",
    },
    {
      src: "/gallery-2.png",
      title: "Penyaluran Buku Pendidikan",
      category: "Sosial",
    },
    {
      src: "/gallery-3.png",
      title: "Workshop Karakter Guru",
      category: "Pelatihan",
    },
    {
      src: "/gallery-1.png",
      title: "Kunjungan Lapangan Siswa",
      category: "Pendidikan",
    },
    {
      src: "/gallery-2.png",
      title: "Bantuan Sarana Sekolah",
      category: "Sosial",
    },
    {
      src: "/gallery-3.png",
      title: "Seminar Literasi Digital",
      category: "Pelatihan",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Header Section */}
      <section className="bg-gray-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Galeri Kegiatan
          </h1>
          <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">
            Dokumentasi visual dari berbagai program dan inisiatif yang telah
            kami jalankan.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img, index) => (
              <div
                key={index}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <p className="text-blue-400 text-sm font-bold uppercase tracking-widest">
                    {img.category}
                  </p>
                  <h3 className="text-white text-xl font-bold mt-2">
                    {img.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation CTA */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            Ingin Berkontribusi untuk Pendidikan yang Lebih Baik?
          </h2>
          <p className="mt-6 text-blue-100 text-lg">
            Dukungan Anda sangat berarti untuk kelangsungan program-program
            pendidikan kami. Setiap kontribusi akan disalurkan secara transparan
            dan tepat sasaran.
          </p>
          <div className="mt-10">
            <a
              href="https://wa.me/your-number"
              className="inline-block bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Donasi via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
