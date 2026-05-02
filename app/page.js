export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Beranda</h1>
      <p className="mt-4 text-xl">Selamat Datang di Yayasan Pendidikan Insan Mulia Gemilang</p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 border rounded-xl">
          <h2 className="text-2xl font-semibold">Kegiatan Terbaru</h2>
          <p className="mt-2 text-gray-600 italic">Segera hadir...</p>
        </div>
        <div className="p-6 border rounded-xl">
          <h2 className="text-2xl font-semibold">Berita Terbaru</h2>
          <p className="mt-2 text-gray-600 italic">Segera hadir...</p>
        </div>
        <div className="p-6 border rounded-xl">
          <h2 className="text-2xl font-semibold">Banner</h2>
          <p className="mt-2 text-gray-600 italic">Placeholder banner...</p>
        </div>
      </div>
    </main>
  );
}
