import Image from "next/image";

export default function TentangKamiPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Header Section */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Tentang Kami</h1>
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            Mengenal lebih dekat visi, misi, dan perjalanan Yayasan Pendidikan Insan Mulia Gemilang.
          </p>
        </div>
      </section>

      {/* Sejarah Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/about-us.png"
                alt="Sejarah YPIMG"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4">Sejarah Perjalanan</h2>
              <p className="mt-6 text-gray-600 leading-relaxed">
                Yayasan Pendidikan Insan Mulia Gemilang (YPIMG) didirikan pada tahun 2020 oleh sekelompok pendidik dan praktisi profesional yang memiliki keresahan yang sama terhadap kualitas karakter generasi muda.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Berawal dari program bimbingan belajar kecil, YPIMG terus berkembang hingga menjadi sebuah yayasan yang mengelola berbagai program pendidikan formal, pelatihan skill, dan aksi sosial pendidikan.
              </p>
              <div className="mt-8 flex gap-8">
                <div>
                  <p className="text-3xl font-bold text-blue-600">5+</p>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Tahun Pengabdian</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600">1000+</p>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Alumni Program</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Struktur Organisasi</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Dikelola oleh tenaga profesional yang berdedikasi tinggi di bidangnya.
          </p>
          
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "H. Ahmad S.", role: "Ketua Yayasan" },
              { name: "Dr. Siti Aminah", role: "Sekretaris" },
              { name: "Bpk. Rahmat H.", role: "Bendahara" },
              { name: "Ibu Maya K.", role: "Kepala Program Pendidikan" }
            ].map((member, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto flex items-center justify-center text-blue-600 text-2xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="mt-2 text-blue-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Pendidikan */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Program Unggulan</h2>
            <p className="mt-4 text-gray-600 text-lg">Kami merancang program yang relevan dengan tantangan zaman.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Pendidikan Karakter",
                desc: "Program integrasi nilai-nilai moral dalam kurikulum harian untuk membentuk kepribadian yang tangguh.",
                icon: "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
              },
              {
                title: "Beasiswa Gemilang",
                desc: "Pemberian dukungan finansial bagi siswa berprestasi dari keluarga pra-sejahtera untuk melanjutkan studi.",
                icon: "M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"
              },
              {
                title: "Literasi Digital",
                desc: "Pelatihan keterampilan teknologi informasi untuk mempersiapkan generasi muda menghadapi era digital.",
                icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              }
            ].map((prog, index) => (
              <div key={index} className="p-10 rounded-3xl bg-blue-50 border border-blue-100 hover:bg-blue-600 hover:text-white transition-all group">
                <div className="w-12 h-12 bg-white text-blue-600 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-blue-400 group-hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={prog.icon} />
                  </svg>
                </div>
                <h3 className="mt-8 text-2xl font-bold">{prog.title}</h3>
                <p className="mt-4 leading-relaxed group-hover:text-blue-50">
                  {prog.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
