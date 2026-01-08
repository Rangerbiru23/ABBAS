'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ArrowLeft, FileText, Scale, AlertTriangle, CheckCircle, Gavel, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function TermsAndConditions() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      {/* Navigation Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'}`}>
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  ABBAS
                </h1>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t pt-4">
              <Link href="/" className="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </Link>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 rounded-full px-4 py-2 mb-6">
              <Gavel className="w-4 h-4" />
              <span className="font-semibold">Terms & Conditions</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Syarat & Ketentuan <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">ABBAS</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Syarat dan ketentuan ini mengatur penggunaan layanan <span className="font-semibold text-blue-600">ABBAS Aquaculture</span> untuk pembesaran ikan bersirip air payau dan integrasi Meta Ads.
            </p>
            
            <div className="mt-8 text-sm text-gray-500">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>

          {/* Terms Content */}
          <div className="space-y-8">
            {/* Agreement */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Perjanjian Layanan</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      Dengan mengakses dan menggunakan layanan <span className="font-semibold">ABBAS</span>, Anda setuju untuk terikat oleh syarat dan ketentuan ini. 
                      Jika Anda tidak setuju dengan bagian manapun dari syarat ini, Anda tidak boleh menggunakan layanan kami.
                    </p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-700 font-medium">
                        Penggunaan layanan kami merupakan penerimaan penuh terhadap semua syarat dan ketentuan yang berlaku.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Services Description */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-cyan-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Deskripsi Layanan</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">Layanan Utama ABBAS:</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li><strong>Pembesaran Ikan Bersirip Air Payau:</strong> Layanan budidaya ikan berkualitas premium termasuk Bandeng, Mujair, Nila Merah, dan spesies lainnya</li>
                        <li><strong>Manajemen Kualitas Air:</strong> Monitoring dan pengelolaan parameter air untuk hasil optimal</li>
                        <li><strong>Konsultasi Teknis:</strong> Bimbingan ahli untuk budidaya ikan air payau</li>
                        <li><strong>Meta Ads Integration:</strong> Layanan pemasaran digital untuk meningkatkan jangkauan pasar</li>
                        <li><strong>Support & Maintenance:</strong> Dukungan teknis dan pemeliharaan sistem</li>
                      </ul>
                    </div>
                    
                    <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-4">
                      <p className="text-cyan-700">
                        <strong>Komitmen Kualitas:</strong> Kami berkomitmen untuk menyediakan layanan terbaik dengan standar industri perikanan yang tinggi.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* User Responsibilities */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-teal-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Scale className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Kewajiban Pengguna</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>Sebagai pengguna layanan <span className="font-semibold">ABBAS</span>, Anda setuju untuk:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Memberikan informasi yang akurat dan lengkap saat pendaftaran</li>
                      <li>Memperbarui informasi pribadi secara berkala</li>
                      <li>Menggunakan layanan sesuai dengan tujuan yang ditentukan</li>
                      <li>Mematuhi semua peraturan dan hukum yang berlaku</li>
                      <li>Tidak melakukan aktivitas yang merugikan pihak lain</li>
                      <li>Melindungi kredensial akun dan tidak membagikannya</li>
                      <li>Melaporkan masalah atau pelanggaran secara tepat waktu</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Payment Terms */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-green-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Syarat Pembayaran</h2>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-3">Metode Pembayaran</h3>
                        <ul className="text-gray-600 space-y-1">
                          <li>• Transfer Bank</li>
                          <li>• E-Wallet (Dana, OVO, GoPay)</li>
                          <li>• Kartu Kredit/Debit</li>
                          <li>• Pembayaran Tunai (untuk transaksi langsung)</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-3">Kebijakan Pembayaran</h3>
                        <ul className="text-gray-600 space-y-1">
                          <li>• DP 50% untuk pemesanan</li>
                          <li>• Pelunasan sebelum pengiriman</li>
                          <li>• Pembayaran tidak dapat dikembalikan</li>
                          <li>• Biaya tambahan untuk pengiriman</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-green-700">
                        <strong>Informasi Penting:</strong> Semua transaksi diproses melalui payment gateway yang aman dan terenkripsi.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Delivery and Shipping */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-yellow-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Pengiriman dan Logistik</h2>
                  <div className="space-y-4 text-gray-600">
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">Kebijakan Pengiriman</h3>
                      <ul className="list-disc list-inside space-y-2">
                        <li>Pengiriman hanya untuk area Sulawesi Tenggara dan sekitarnya</li>
                        <li>Estimasi waktu pengiriman 1-3 hari kerja</li>
                        <li>Packing khusus untuk menjaga kualitas ikan</li>
                        <li>Asuransi pengiriman untuk nilai transaksi di atas Rp 5.000.000</li>
                        <li>Resi pengiriman akan dikirimkan via email/WhatsApp</li>
                      </ul>
                    </div>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <p className="text-yellow-700">
                        <strong>Perhatian:</strong> Kami tidak bertanggung jawab atas keterlambatan pengiriman yang disebabkan oleh pihak ketiga (ekspedisi).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Warranty and Returns */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-purple-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Garansi dan Pengembalian</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">Kebijakan Garansi</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li><strong>Garansi Kualitas:</strong> Ikan yang dikirim dalam kondisi sehat dan sesuai standar</li>
                        <li><strong>Garansi Kehidupan:</strong> 90% tingkat kelangsungan hidup sampai tujuan</li>
                        <li><strong>Garansi Teknis:</strong> Dukungan teknis gratis selama 7 hari setelah pengiriman</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">Kondisi Pengembalian</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-2">
                        <li>Klaim garansi harus diajukan maksimal 24 jam setelah penerimaan</li>
                        <li>Wajib menyertakan foto/video bukti kerusakan</li>
                        <li>Pengembalian hanya berlaku untuk ikan mati saat diterima</li>
                        <li>Penggantian akan diproses dalam 3-5 hari kerja</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Intellectual Property */}
            <section className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Hak Kekayaan Intelektual</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Semua konten, materi, dan merek dagang yang terdapat dalam layanan <span className="font-semibold">ABBAS</span> adalah milik eksklusif kami:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Nama "ABBAS" dan logo terdaftar sebagai merek dagang</li>
                  <li>Konten website, gambar, dan video dilindungi hak cipta</li>
                  <li>Metode budidaya dan teknologi merupakan rahasia dagang</li>
                  <li>Strategi Meta Ads dan materi pemasaran adalah properti intelektual</li>
                </ul>
                <div className="bg-white rounded-xl p-6 border border-blue-200">
                  <p className="text-blue-700">
                    <strong>Larangan:</strong> Dilarang keras menyalin, mendistribusikan, atau menggunakan materi milik <span className="font-semibold">ABBAS</span> tanpa izin tertulis.
                  </p>
                </div>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-red-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Batasan Tanggung Jawab</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      <span className="font-semibold">ABBAS</span> tidak bertanggung jawab atas:
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Kerugian tidak langsung, insidental, atau konsekuensial</li>
                      <li>Kehilangan data atau informasi pengguna</li>
                      <li>Gangguan layanan yang disebabkan oleh pihak ketiga</li>
                      <li>Kerusakan akibat penggunaan layanan yang tidak sesuai</li>
                      <li>Keuntungan yang hilang atau peluang bisnis</li>
                    </ul>
                    
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <p className="text-red-700">
                        <strong>Maksimum Tanggung Jawab:</strong> Tanggung jawab maksimal kami terbatas pada nilai transaksi yang terkait dengan klaim tersebut.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Termination */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-orange-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Pemutusan Layanan</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-orange-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Hak ABBAS untuk Memutus</h3>
                  <p className="text-gray-600 text-sm">
                    Kami berhak memutus atau menangguhkan layanan jika:
                  </p>
                  <ul className="mt-3 text-gray-600 text-sm space-y-1">
                    <li>• Pelanggaran syarat dan ketentuan</li>
                    <li>• Penggunaan ilegal atau penipuan</li>
                    <li>• Tidak membayar tagihan</li>
                    <li>• Membahayakan sistem atau pengguna lain</li>
                  </ul>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Hak Pengguna untuk Berhenti</h3>
                  <p className="text-gray-600 text-sm">
                    Anda dapat berhenti berlangganan kapan saja dengan:
                  </p>
                  <ul className="mt-3 text-gray-600 text-sm space-y-1">
                    <li>• Pemberitahuan 30 hari sebelumnya</li>
                    <li>• Penyelesaian semua pembayaran</li>
                    <li>• Pengembalian semua aset perusahaan</li>
                    <li>• Penghapusan data pribadi (sesuai permintaan)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Governing Law */}
            <section className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Hukum yang Berlaku</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Syarat dan ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. 
                  Setiap sengketa akan diselesaikan melalui:
                </p>
                <ol className="list-decimal list-inside space-y-2">
                  <li><strong>Negosiasi Damai:</strong> Upaya penyelesaian secara musyawarah</li>
                  <li><strong>Mediasi:</strong> Melalui mediator profesional jika negosiasi gagal</li>
                  <li><strong>Pengadilan Negeri Kendari:</strong> Sebagai yurisdiksi eksklusif</li>
                </ol>
                <p>
                  Bahasa resmi untuk syarat dan ketentuan ini adalah Bahasa Indonesia. 
                  Jika ada perbedaan antara versi bahasa, versi Bahasa Indonesia yang berlaku.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Hubungi Kami</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-4">Untuk pertanyaan hukum:</h3>
                  <div className="space-y-3 text-gray-600">
                    <p><strong>Email Legal:</strong> legal@abbas-aquaculture.com</p>
                    <p><strong>Telepon:</strong> 085285703504</p>
                    <p><strong>Alamat:</strong> DUSUN II, Desa Panggoosi, Kec. Tinanggea, Kab. Konawe Selatan, Provinsi Sulawesi Tenggara</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-4">Jam Operasional:</h3>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-700">
                      <strong>Senin - Sabtu:</strong> 08:00 - 17:00 WITA<br />
                      <strong>Minggu & Hari Libur:</strong> Tutup<br />
                      <strong>Respons Email:</strong> Maksimal 48 jam
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Action Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-3">
                Kembali ke Beranda
              </Button>
            </Link>
            <Link href="/privacy">
              <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3">
                Lihat Privacy Policy
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold">ABBAS</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              © 2024 ABBAS Aquaculture. All rights reserved.
            </p>
            <div className="flex justify-center space-x-6">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}