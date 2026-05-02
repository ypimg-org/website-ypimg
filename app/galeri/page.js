export default function GaleriPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Galeri Kegiatan</h1>
      <p className="mt-4 text-xl text-gray-600">Dokumentasi dan Rencana Kegiatan Yayasan</p>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Placeholder untuk Galeri Foto */}
        <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
          <span className="text-gray-500 text-sm">Dokumentasi Foto (Local)</span>
        </div>
        <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
          <span className="text-gray-500 text-sm">Embed Instagram/YouTube</span>
        </div>
        <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
          <span className="text-gray-500 text-sm">Rencana Kegiatan Selanjutnya</span>
        </div>
      </div>

      <section className="mt-16 bg-blue-50 p-8 rounded-2xl border border-blue-100 text-center w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-blue-900">Mari Berkontribusi</h2>
        <p className="mt-2 text-blue-800">
          Setiap bantuan Anda sangat berarti bagi kelancaran kegiatan kami.
        </p>
        <a
          href="https://wa.me/your-number"
          className="mt-6 inline-block bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-shadow shadow-lg"
          target="_blank"
          rel="noopener noreferrer"
        >
          Donasi via WhatsApp
        </a>
      </section>
    </main>
  );
}
