'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ArrowLeft, Shield, Eye, Lock, Database, UserCheck, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function PrivacyPolicy() {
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
                  <Shield className="w-6 h-6 text-white" />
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
              <Shield className="w-4 h-4" />
              <span className="font-semibold">Privacy Policy</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Kebijakan Privasi <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">ABBAS</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              Kami di <span className="font-semibold text-blue-600">ABBAS</span> berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda dalam layanan pembesaran ikan bersirip air payau dan integrasi Meta Ads.
            </p>
            
            <div className="mt-8 text-sm text-gray-500">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>

          {/* Privacy Content */}
          <div className="space-y-8">
            {/* Introduction */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Pendahuluan</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      Selamat datang di Kebijakan Privasi <span className="font-semibold">ABBAS Aquaculture</span>. 
                      Dokumen ini menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagikan informasi pribadi Anda saat menggunakan layanan kami.
                    </p>
                    <p>
                      Dengan menggunakan layanan <span className="font-semibold">ABBAS</span>, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Data Collection */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-cyan-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Database className="w-6 h-6 text-cyan-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Informasi yang Kami Kumpulkan</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Informasi Pribadi</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>Nama lengkap dan nama perusahaan</li>
                        <li>Alamat email dan nomor telepon</li>
                        <li>Alamat lengkap untuk pengiriman</li>
                        <li>Informasi pembayaran dan faktur</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Informasi Teknis</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>Alamat IP dan lokasi geografis</li>
                        <li>Jenis perangkat dan browser</li>
                        <li>Data penggunaan website dan Meta Ads</li>
                        <li>Cookies dan data tracking</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-2">Informasi Bisnis</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>Riwayat pembelian ikan</li>
                        <li>Preferensi produk dan layanan</li>
                        <li>Komunikasi dengan tim kami</li>
                        <li>Feedback dan evaluasi layanan</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Data Usage */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-teal-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Cara Kami Menggunakan Informasi</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>Kami menggunakan informasi yang dikumpulkan untuk:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>Menyediakan Layanan:</strong> Memproses pesanan pembesaran ikan dan konsultasi teknis</li>
                      <li><strong>Meta Ads Integration:</strong> Mengoptimalkan kampanye iklan dan targeting audiens</li>
                      <li><strong>Komunikasi:</strong> Mengirim update produk, newsletter, dan informasi layanan</li>
                      <li><strong>Penyempurnaan Layanan:</strong> Menganalisis data untuk meningkatkan kualitas layanan</li>
                      <li><strong>Keamanan:</strong> Melindungi transaksi dan mencegah aktivitas penipuan</li>
                      <li><strong>Kepatuhan Hukum:</strong> Memenuhi kewajiban hukum dan regulasi yang berlaku</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Data Protection */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-green-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Keamanan Data</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>
                      <span className="font-semibold">ABBAS</span> mengimplementasikan langkah-langkah keamanan yang komprehensif:
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Enkripsi data selama transmisi dan penyimpanan</li>
                      <li>Akses terbatas ke informasi pribadi</li>
                      <li>System monitoring dan deteksi intrusi</li>
                      <li>Backup data secara berkala</li>
                      <li>Update keamanan rutin pada semua sistem</li>
                    </ul>
                    <p className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-blue-700">
                      <strong>Catatan:</strong> Meskipun kami berupaya melindungi data Anda, tidak ada sistem yang 100% aman. 
                      Kami tidak dapat menjamin keamanan absolut data yang Anda kirimkan melalui internet.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Third Party Sharing */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-yellow-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Pembagian Data dengan Pihak Ketiga</h2>
                  <div className="space-y-4 text-gray-600">
                    <p>Kami dapat membagikan informasi Anda dengan:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li><strong>Meta Platforms:</strong> Untuk integrasi Meta Ads dan targeting iklan</li>
                      <li><strong>Payment Processors:</strong> Untuk memproses pembayaran secara aman</li>
                      <li><strong>Shipping Partners:</strong> Untuk pengiriman produk dan logistik</li>
                      <li><strong>Regulatory Authorities:</strong> Jika diwajibkan oleh hukum</li>
                      <li><strong>Service Providers:</strong> Penyedia layanan terkait operasional bisnis</li>
                    </ul>
                    <p>
                      Kami tidak menjual, menyewakan, atau membagikan informasi pribadi Anda dengan pihak ketiga untuk tujuan pemasaran tanpa persetujuan Anda.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* User Rights */}
            <section className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Hak Anda sebagai Pengguna</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Hak Akses</h3>
                  <p className="text-gray-600 text-sm">
                    Anda berhak mengakses dan mengetahui data pribadi yang kami simpan tentang Anda.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Hak Koreksi</h3>
                  <p className="text-gray-600 text-sm">
                    Anda dapat memperbarui atau mengoreksi informasi pribadi yang tidak akurat.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Hak Penghapusan</h3>
                  <p className="text-gray-600 text-sm">
                    Anda dapat meminta penghapusan data pribadi Anda dari sistem kami.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Hak Pembatasan</h3>
                  <p className="text-gray-600 text-sm">
                    Anda dapat membatasi pemrosesan data pribadi Anda dalam kondisi tertentu.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-white rounded-2xl p-8 shadow-lg border border-blue-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Hubungi Kami</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-4">Untuk pertanyaan privasi data:</h3>
                  <div className="space-y-3 text-gray-600">
                    <p><strong>Email:</strong> privacy@abbas-aquaculture.com</p>
                    <p><strong>Telepon:</strong> 085285703504</p>
                    <p><strong>Alamat:</strong> DUSUN II, Desa Panggoosi, Kec. Tinanggea, Kab. Konawe Selatan, Provinsi Sulawesi Tenggara</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-4">Waktu respons:</h3>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-700">
                      Kami akan merespons pertanyaan privasi Anda dalam waktu <strong>14 hari kerja</strong> sejak diterimanya permintaan Anda.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Policy Updates */}
            <section className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Perubahan Kebijakan</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <span className="font-semibold">ABBAS</span> dapat memperbarui kebijakan privasi ini dari waktu ke waktu untuk mencerminkan:
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Perubahan dalam praktik data kami</li>
                  <li>Pembaruan layanan dan teknologi</li>
                  <li>Perubahan regulasi dan hukum yang berlaku</li>
                  <li>Feedback dari pelanggan</li>
                </ul>
                <p>
                  Perubahan signifikan akan diinformasikan melalui email atau notifikasi di website kami.
                </p>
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
            <Link href="/terms">
              <Button variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3">
                Lihat Terms & Conditions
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
                <Shield className="w-5 h-5 text-white" />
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