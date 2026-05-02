export default function TentangKamiPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Tentang Kami</h1>
      <div className="mt-8 max-w-2xl space-y-6">
        <section>
          <h2 className="text-2xl font-semibold">Profil Yayasan</h2>
          <p className="mt-2 text-gray-700 leading-relaxed">
            Yayasan Pendidikan Insan Mulia Gemilang berkomitmen untuk mencerdaskan kehidupan bangsa melalui pendidikan yang berkualitas dan berkarakter.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Sejarah Perjalanan</h2>
          <p className="mt-2 text-gray-700 leading-relaxed">
            Didirikan dengan visi untuk memberikan dampak positif bagi masyarakat sekitar melalui program-program pendidikan yang inklusif.
          </p>
        </section>
        <section className="bg-green-50 p-6 rounded-lg border border-green-200">
          <h2 className="text-2xl font-semibold text-green-800">Donasi</h2>
          <p className="mt-2 text-green-700">
            Dukung program kami melalui donasi. Klik tombol di bawah untuk informasi lebih lanjut via WhatsApp.
          </p>
          <a
            href="https://wa.me/your-number"
            className="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi via WhatsApp
          </a>
        </section>
      </div>
    </main>
  );
}
