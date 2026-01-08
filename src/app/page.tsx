'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, ChevronRight, Fish, Waves, TrendingUp, Users, Target, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      {/* Navigation Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'}`}>
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <Fish className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                ABBAS
              </h1>
              <span className="hidden sm:inline text-sm text-gray-600 ml-2">Aquaculture</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Beranda</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Tentang</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Layanan</button>
              <button onClick={() => scrollToSection('meta-ads')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Meta Ads</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Kontak</button>
              <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                Konsultasi Gratis
              </Button>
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
              <div className="flex flex-col space-y-3">
                <button onClick={() => scrollToSection('home')} className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Beranda</button>
                <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Tentang</button>
                <button onClick={() => scrollToSection('services')} className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Layanan</button>
                <button onClick={() => scrollToSection('meta-ads')} className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Meta Ads</button>
                <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2">Kontak</button>
                <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 w-full">
                  Konsultasi Gratis
                </Button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-cyan-500/10 to-teal-400/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-blue-200">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-700">Pembesaran Ikan Bersirip Air Payau Terpercaya</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 bg-clip-text text-transparent">
                ABBAS
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
              Spesialis Pembesaran Ikan Bersirip Air Payau dengan Teknologi Modern dan 
              <span className="font-semibold text-blue-600"> Meta Ads Integration</span> untuk Pasar Digital
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-4 text-lg">
                Mulai Konsultasi
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 text-lg">
                Lihat Portfolio
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-blue-200">
                <Fish className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Kualitas Terbaik</h3>
                <p className="text-gray-600 text-sm">Ikan sehat dan berkualitas tinggi dengan standar internasional</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-cyan-200">
                <Waves className="w-8 h-8 text-cyan-600 mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Teknologi Modern</h3>
                <p className="text-gray-600 text-sm">Sistem pembesaran dengan teknologi terkini dan termonitor</p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-teal-200">
                <Target className="w-8 h-8 text-teal-600 mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Meta Ads Ready</h3>
                <p className="text-gray-600 text-sm">Integrasi pemasaran digital untuk jangkauan pasar luas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Tentang <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">ABBAS</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Pioneer dalam industri pembesaran ikan bersirip air payau dengan kombinasi 
                tradisional dan digital marketing modern
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white mb-8">
                  <h3 className="text-2xl font-bold mb-4">Visi Kami</h3>
                  <p className="text-blue-100">
                    Menjadi leader industri perikanan air payau di Indonesia dengan 
                    mengintegrasikan teknologi modern dan pemasaran digital yang efektif.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Tim Profesional</h4>
                      <p className="text-gray-600">Didukung oleh ahli perikanan berpengalaman lebih dari 10 tahun</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-cyan-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Lokasi Strategis</h4>
                      <p className="text-gray-600">
                        DUSUN II, Desa Panggoosi, Kec. Tinanggea, Kab. Konawe Selatan, Sulawesi Tenggara
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-200">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Misi Kami</h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <ChevronRight className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Menghasilkan ikan berkualitas premium dengan standar internasional</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <ChevronRight className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Mengembangkan teknologi budidaya yang berkelanjutan</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <ChevronRight className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Memperluas jangkauan pasar melalui Meta Ads integration</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <ChevronRight className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Meningkatkan kesejahteraan masyarakat lokal</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Layanan Unggulan</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solusi lengkap untuk kebutuhan pembesaran ikan bersirip air payau
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Fish className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Pembesaran Ikan Premium</h3>
                <p className="text-gray-600 mb-6">
                  Layanan pembesaran ikan bersirip air payau dengan kualitas terbaik dan monitoring ketat
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Bandeng</li>
                  <li>• Mujair</li>
                  <li>• Nila Merah</li>
                  <li>• Ikan Lainnya</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-teal-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Waves className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Manajemen Kualitas Air</h3>
                <p className="text-gray-600 mb-6">
                  Sistem monitoring dan manajemen kualitas air secara real-time untuk hasil optimal
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• pH Balance</li>
                  <li>• Oksigen Terlarut</li>
                  <li>• Suhu Optimal</li>
                  <li>• Salinitas</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-400 to-green-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Konsultasi Teknis</h3>
                <p className="text-gray-600 mb-6">
                  Konsultasi lengkap untuk budidaya ikan air payau yang efisien dan menguntungkan
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Perencanaan</li>
                  <li>• Pelatihan</li>
                  <li>• Troubleshooting</li>
                  <li>• Optimasi</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Meta Ads Section */}
      <section id="meta-ads" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full px-6 py-3 mb-6">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold">Meta Ads Integration</span>
              </div>
              <h2 className="text-4xl font-bold mb-4">Pemasaran Digital Modern</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Mengintegrasikan bisnis perikanan dengan Meta Ads untuk jangkauan pasar yang lebih luas
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-200">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Keunggulan Meta Ads</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white font-bold text-sm">1</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">Targeting Presisi</h4>
                        <p className="text-gray-600 text-sm">Menjangkau pembeli potensial dengan demografi dan minat yang tepat</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white font-bold text-sm">2</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">ROI Maksimal</h4>
                        <p className="text-gray-600 text-sm">Optimasi budget iklan untuk hasil penjualan terbaik</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white font-bold text-sm">3</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">Analytics Real-time</h4>
                        <p className="text-gray-600 text-sm">Monitoring performa iklan dan penjualan secara langsung</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
                <div className="flex items-center space-x-2 mb-6">
                  <Facebook className="w-8 h-8 text-blue-400" />
                  <span className="text-2xl font-bold">Meta Ads</span>
                </div>
                
                <h3 className="text-xl font-bold mb-4">Platform Coverage</h3>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Facebook Ads - Jangkauan 2.9M+ users di Indonesia</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                    <span>Instagram Ads - Visual marketing yang menarik</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span>WhatsApp Business - Direct customer communication</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span>Marketplace Integration - Tokopedia & Shopee</span>
                  </li>
                </ul>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-300">Campaign Performance</span>
                    <span className="text-sm font-bold text-green-400">+245%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">85% target achieved this quarter</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Hubungi <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">ABBAS</span></h2>
              <p className="text-xl text-gray-600">
                Siap memulai partnership dalam bisnis perikanan modern?
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-white border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Informasi Kontak</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">Alamat</h4>
                        <p className="text-gray-600">
                          DUSUN II, Desa/Kelurahan Panggoosi<br />
                          Kec. Tinanggea, Kab. Konawe Selatan<br />
                          Provinsi Sulawesi Tenggara
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-cyan-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">Telepon</h4>
                        <p className="text-gray-600">085285703504</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-teal-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                        <p className="text-gray-600">info@abbas-aquaculture.com</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t">
                    <h4 className="font-semibold text-gray-800 mb-4">Follow Us</h4>
                    <div className="flex space-x-4">
                      <button className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                        <Facebook className="w-5 h-5" />
                      </button>
                      <button className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg flex items-center justify-center hover:from-purple-700 hover:to-pink-700 transition-colors">
                        <Instagram className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-600 to-cyan-500 border-0 shadow-lg text-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6">Konsultasi Gratis</h3>
                  <p className="text-blue-100 mb-8">
                    Dapatkan konsultasi gratis tentang pembesaran ikan dan strategi pemasaran digital untuk bisnis Anda.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Response Time</span>
                        <span className="text-green-300">≤ 24 Jam</span>
                      </div>
                    </div>
                    
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Consultation</span>
                        <span className="text-green-300">Free</span>
                      </div>
                    </div>
                    
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Availability</span>
                        <span className="text-green-300">Mon-Sat, 8AM-5PM</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full mt-8 bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                    <Phone className="w-4 h-4 mr-2" />
                    Hubungi Sekarang
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Fish className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">ABBAS</h3>
              </div>
              <p className="text-gray-400 text-sm">
                Spesialis pembesaran ikan bersirip air payau dengan integrasi Meta Ads modern.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Pembesaran Ikan</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Manajemen Kualitas Air</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Konsultasi Teknis</button></li>
                <li><button onClick={() => scrollToSection('meta-ads')} className="hover:text-white transition-colors">Meta Ads Integration</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">Tentang Kami</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Kontak</button></li>
                <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
                <li><button className="hover:text-white transition-colors">Terms & Conditions</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">
                Dapatkan update terbaru tentang teknologi perikanan dan digital marketing.
              </p>
              <div className="flex space-x-2">
                <input 
                  type="email" 
                  placeholder="Email Anda" 
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
                <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2024 ABBAS Aquaculture. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <button className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</button>
                <button className="text-gray-400 hover:text-white transition-colors text-sm">Terms & Conditions</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}