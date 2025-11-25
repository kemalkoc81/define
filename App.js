{\rtf1\ansi\ansicpg1254\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import React, \{ useState, useEffect, useRef \} from 'react';\
import \{ Camera, Home, BookOpen, User, Crown, Image as ImageIcon, Scan, ChevronRight, Search, Menu, X, Share2, Info \} from 'lucide-react';\
\
// --- ANA UYGULAMA B\uc0\u304 LE\u350 EN\u304  ---\
export default function App() \{\
  const [activeTab, setActiveTab] = useState('home');\
  const [showPremiumModal, setShowPremiumModal] = useState(false);\
\
  // Sayfa De\uc0\u287 i\u351 tirme Fonksiyonu\
  const renderContent = () => \{\
    switch (activeTab) \{\
      case 'home': return <HomeTab onNavigate=\{setActiveTab\} />;\
      case 'camera': return <CameraTab setShowPremiumModal=\{setShowPremiumModal\} />;\
      case 'guide': return <GuideTab setShowPremiumModal=\{setShowPremiumModal\} />;\
      case 'profile': return <ProfileTab setShowPremiumModal=\{setShowPremiumModal\} />;\
      default: return <HomeTab onNavigate=\{setActiveTab\} />;\
    \}\
  \};\
\
  return (\
    <div className="flex flex-col h-screen bg-neutral-900 text-white font-sans overflow-hidden">\
      \
      \{/* \'dcst Header */\}\
      <header className="bg-neutral-900/90 backdrop-blur-md border-b border-yellow-600/30 p-4 sticky top-0 z-20 flex justify-between items-center shadow-lg">\
        <div className="flex items-center gap-2">\
          <div className="w-8 h-8 bg-gradient-to-tr from-yellow-600 to-yellow-300 rounded-lg flex items-center justify-center shadow-yellow-500/20 shadow-lg">\
            <Scan className="w-5 h-5 text-black" />\
          </div>\
          <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-200 to-yellow-600 bg-clip-text text-transparent">\
            Define Pro\
          </h1>\
        </div>\
        <button \
          onClick=\{() => setShowPremiumModal(true)\}\
          className="bg-yellow-600/20 text-yellow-500 px-3 py-1 rounded-full text-xs font-bold border border-yellow-600/50 flex items-center gap-1 hover:bg-yellow-600 hover:text-black transition-all"\
        >\
          <Crown className="w-3 h-3" /> VIP\
        </button>\
      </header>\
\
      \{/* Ana \uc0\u304 \'e7erik Alan\u305  */\}\
      <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide">\
        \{renderContent()\}\
      </main>\
\
      \{/* Alt Navigasyon (Tab Bar) */\}\
      <nav className="bg-neutral-900 border-t border-white/10 fixed bottom-0 w-full z-30 pb-safe">\
        <div className="flex justify-around items-center h-16">\
          <NavItem icon=\{Home\} label="Ana Sayfa" isActive=\{activeTab === 'home'\} onClick=\{() => setActiveTab('home')\} />\
          <NavItem icon=\{BookOpen\} label="Rehber" isActive=\{activeTab === 'guide'\} onClick=\{() => setActiveTab('guide')\} />\
          \
          \{/* Ortadaki B\'fcy\'fck Kamera Butonu */\}\
          <div className="relative -top-5">\
            <button \
              onClick=\{() => setActiveTab('camera')\}\
              className=\{`w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-yellow-600/40 transition-transform active:scale-95 $\{\
                activeTab === 'camera' \
                ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-black ring-4 ring-neutral-900' \
                : 'bg-neutral-800 border border-yellow-600/50 text-yellow-500'\
              \}`\}\
            >\
              <Camera size=\{28\} />\
            </button>\
          </div>\
\
          <NavItem icon=\{Share2\} label="Payla\uc0\u351 " isActive=\{activeTab === 'share'\} onClick=\{() => alert("Uygulama linki kopyaland\u305 !")\} />\
          <NavItem icon=\{User\} label="Profil" isActive=\{activeTab === 'profile'\} onClick=\{() => setActiveTab('profile')\} />\
        </div>\
      </nav>\
\
      \{/* Premium Modal (\'d6deme/\'dcyelik Ekran\uc0\u305 ) */\}\
      \{showPremiumModal && (\
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">\
          <div className="bg-neutral-800 w-full max-w-sm rounded-2xl border border-yellow-600/30 overflow-hidden shadow-2xl">\
            <div className="h-32 bg-gradient-to-br from-yellow-700 to-yellow-500 flex items-center justify-center relative">\
              <button onClick=\{() => setShowPremiumModal(false)\} className="absolute top-4 right-4 bg-black/20 p-1 rounded-full text-white hover:bg-black/40">\
                <X size=\{20\} />\
              </button>\
              <Crown size=\{48\} className="text-white drop-shadow-lg" />\
            </div>\
            <div className="p-6 text-center">\
              <h2 className="text-2xl font-bold text-white mb-2">Define Pro VIP</h2>\
              <p className="text-gray-400 text-sm mb-6">S\uc0\u305 n\u305 rs\u305 z AI analizi, uzman yorumlar\u305  ve gizli haritalara eri\u351 im kazan\u305 n.</p>\
              \
              <ul className="text-left space-y-3 mb-6">\
                <li className="flex items-center gap-2 text-sm text-gray-300"><Crown size=\{16\} className="text-yellow-500"/> S\uc0\u305 n\u305 rs\u305 z Foto\u287 raf Analizi</li>\
                <li className="flex items-center gap-2 text-sm text-gray-300"><Crown size=\{16\} className="text-yellow-500"/> Uzman Defineci Deste\uc0\u287 i</li>\
                <li className="flex items-center gap-2 text-sm text-gray-300"><Crown size=\{16\} className="text-yellow-500"/> Reklams\uc0\u305 z Deneyim</li>\
              </ul>\
\
              <button className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-yellow-500/20 transition-all">\
                Hemen Y\'fckselt (\uc0\u8378 49.99/ay)\
              </button>\
              <p className="text-xs text-gray-500 mt-4">\uc0\u304 stedi\u287 in zaman iptal et.</p>\
            </div>\
          </div>\
        </div>\
      )\}\
\
    </div>\
  );\
\}\
\
// --- ALT B\uc0\u304 LE\u350 ENLER ---\
\
const NavItem = (\{ icon: Icon, label, isActive, onClick \}) => (\
  <button \
    onClick=\{onClick\} \
    className=\{`flex flex-col items-center justify-center w-16 space-y-1 transition-colors $\{isActive ? 'text-yellow-500' : 'text-gray-500 hover:text-gray-300'\}`\}\
  >\
    <Icon size=\{20\} strokeWidth=\{isActive ? 2.5 : 2\} />\
    <span className="text-[10px] font-medium">\{label\}</span>\
  </button>\
);\
\
// 1. ANA SAYFA TAB\
const HomeTab = (\{ onNavigate \}) => (\
  <div className="p-4 space-y-6">\
    \{/* Kar\uc0\u351 \u305 lama Kart\u305  */\}\
    <div className="relative overflow-hidden rounded-2xl bg-neutral-800 border border-yellow-600/20 shadow-lg">\
      <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>\
      <div className="p-6 relative z-10">\
        <h2 className="text-2xl font-bold text-white mb-1">Ho\uc0\u351  Geldin, Avc\u305 .</h2>\
        <p className="text-gray-400 text-sm mb-4">Bug\'fcn hangi i\uc0\u351 areti \'e7\'f6zmek istersin?</p>\
        <button \
          onClick=\{() => onNavigate('camera')\}\
          className="bg-yellow-600 text-black px-6 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-yellow-500 transition-colors w-full justify-center"\
        >\
          <Camera size=\{18\} />\
          Hemen Analiz Et\
        </button>\
      </div>\
    </div>\
\
    \{/* Kategoriler */\}\
    <div>\
      <div className="flex justify-between items-center mb-3">\
        <h3 className="font-bold text-lg text-gray-200">H\uc0\u305 zl\u305  Eri\u351 im</h3>\
      </div>\
      <div className="grid grid-cols-2 gap-3">\
        <QuickCard title="\uc0\u304 \u351 aret S\'f6zl\'fc\u287 \'fc" icon=\{BookOpen\} color="bg-blue-600" onClick=\{() => onNavigate('guide')\} />\
        <QuickCard title="Topluluk" icon=\{Share2\} color="bg-purple-600" onClick=\{() => alert('Topluluk yak\uc0\u305 nda a\'e7\u305 lacak!')\} />\
        <QuickCard title="Haritalar" icon=\{Search\} color="bg-green-600" isLocked=\{true\} />\
        <QuickCard title="Dedekt\'f6rler" icon=\{Scan\} color="bg-orange-600" />\
      </div>\
    </div>\
\
    \{/* Haber Ak\uc0\u305 \u351 \u305  (Dinamik \u304 \'e7erik Hissi) */\}\
    <div>\
      <h3 className="font-bold text-lg text-gray-200 mb-3">G\'fcncel Haberler</h3>\
      <div className="space-y-3">\
        <NewsCard \
          title="T\'fcm\'fcl\'fcslerde Yeni D\'f6nem" \
          desc="K\'fclt\'fcr Bakanl\uc0\u305 \u287 \u305  yeni y\'f6netmeli\u287 i yay\u305 nlad\u305 . \u304 \u351 te detaylar..."\
          date="2 Saat \'d6nce"\
        />\
        <NewsCard \
          title="Ermeni \uc0\u304 \u351 aretleri ve Anlamlar\u305 " \
          desc="En \'e7ok kar\uc0\u305 \u351 t\u305 r\u305 lan 5 i\u351 aretin detayl\u305  analizi."\
          date="D\'fcn"\
        />\
      </div>\
    </div>\
  </div>\
);\
\
const QuickCard = (\{ title, icon: Icon, color, onClick, isLocked \}) => (\
  <button \
    onClick=\{onClick\}\
    className="bg-neutral-800 p-4 rounded-xl border border-white/5 flex flex-col items-center justify-center gap-3 hover:bg-neutral-750 transition-colors relative group active:scale-95"\
  >\
    \{isLocked && (\
      <div className="absolute top-2 right-2 bg-black/50 p-1 rounded-full">\
        <Crown size=\{12\} className="text-yellow-500" />\
      </div>\
    )\}\
    <div className=\{`w-10 h-10 $\{color\} rounded-full flex items-center justify-center text-white shadow-lg`\}>\
      <Icon size=\{20\} />\
    </div>\
    <span className="text-xs font-medium text-gray-300">\{title\}</span>\
  </button>\
);\
\
const NewsCard = (\{ title, desc, date \}) => (\
  <div className="bg-neutral-800 p-3 rounded-xl border border-white/5 flex gap-3 cursor-pointer hover:bg-neutral-750">\
    <div className="w-16 h-16 bg-neutral-700 rounded-lg flex-shrink-0 flex items-center justify-center">\
      <ImageIcon size=\{24\} className="text-gray-500" />\
    </div>\
    <div className="flex-1">\
      <h4 className="font-bold text-sm text-gray-200 line-clamp-1">\{title\}</h4>\
      <p className="text-xs text-gray-400 line-clamp-2 mt-1">\{desc\}</p>\
      <span className="text-[10px] text-yellow-600 mt-2 block font-medium">\{date\}</span>\
    </div>\
  </div>\
);\
\
// 2. KAMERA / AI TABI\
const CameraTab = (\{ setShowPremiumModal \}) => \{\
  const [isAnalyzing, setIsAnalyzing] = useState(false);\
  const [result, setResult] = useState(null);\
  const videoRef = useRef(null);\
\
  const startAnalysis = () => \{\
    setIsAnalyzing(true);\
    // Sim\'fclasyon: 2 saniye sonra sonu\'e7 g\'f6ster\
    setTimeout(() => \{\
      setIsAnalyzing(false);\
      setResult(\{\
        name: "Oyma \uc0\u304 \u351 areti (Kare)",\
        confidence: 89,\
        desc: "Bu i\uc0\u351 aret genellikle oda mezar\u305  veya mahzen giri\u351 ini temsil edebilir. \'c7evredeki kayal\u305 k alanlar\u305  kontrol ediniz.",\
        isPremium: false\
      \});\
    \}, 2000);\
  \};\
\
  return (\
    <div className="h-full flex flex-col p-4">\
      \{/* Kamera Alan\uc0\u305  */\}\
      <div className="flex-1 bg-black rounded-2xl overflow-hidden relative border border-gray-800 shadow-2xl">\
        \{!result ? (\
          <>\
            <div className="absolute inset-0 flex items-center justify-center">\
              <p className="text-gray-500 text-sm">Kamera \'d6nizleme</p>\
              \{/* Not: Ger\'e7ek app'te buraya video stream gelecek */\}\
            </div>\
            \
            \{/* Tarama Efekti */\}\
            \{isAnalyzing && (\
              <div className="absolute inset-0 bg-yellow-500/10 z-10 animate-pulse flex items-center justify-center">\
                <div className="w-full h-1 bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.8)] absolute top-0 animate-[scan_2s_ease-in-out_infinite]"></div>\
                <span className="bg-black/70 px-4 py-2 rounded-full text-yellow-500 text-sm font-bold backdrop-blur-md border border-yellow-500/30">\
                  Analiz Ediliyor...\
                </span>\
              </div>\
            )\}\
\
            \{/* Kamera UI */\}\
            <div className="absolute bottom-6 w-full flex justify-center items-center gap-6 z-20">\
              <button className="p-3 bg-black/40 rounded-full text-white backdrop-blur-sm hover:bg-black/60">\
                <ImageIcon size=\{24\} />\
              </button>\
              <button \
                onClick=\{startAnalysis\}\
                className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center bg-transparent hover:bg-white/10 transition-all active:scale-90"\
              >\
                <div className="w-12 h-12 bg-yellow-500 rounded-full border-2 border-black"></div>\
              </button>\
              <button className="p-3 bg-black/40 rounded-full text-white backdrop-blur-sm hover:bg-black/60">\
                <Info size=\{24\} />\
              </button>\
            </div>\
          </>\
        ) : (\
          // SONU\'c7 EKRANI\
          <div className="absolute inset-0 bg-neutral-900 p-6 flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4">\
            <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-4 border border-green-500/50">\
               <Scan size=\{40\} className="text-green-500" />\
            </div>\
            <h2 className="text-2xl font-bold text-white mb-1">% \{result.confidence\} E\uc0\u351 le\u351 me</h2>\
            <h3 className="text-xl text-yellow-500 font-bold mb-4">\{result.name\}</h3>\
            \
            <div className="bg-neutral-800 p-4 rounded-xl border border-white/10 mb-6 text-left w-full">\
              <p className="text-gray-300 text-sm leading-relaxed">\{result.desc\}</p>\
            </div>\
\
            <button \
              onClick=\{() => setShowPremiumModal(true)\}\
              className="w-full bg-gradient-to-r from-yellow-700 to-yellow-600 p-4 rounded-xl font-bold mb-3 flex items-center justify-center gap-2"\
            >\
              <Crown size=\{18\} />\
              Detayl\uc0\u305  Rapor Al (VIP)\
            </button>\
            \
            <button \
              onClick=\{() => setResult(null)\}\
              className="text-gray-400 text-sm hover:text-white mt-2"\
            >\
              Yeni Tarama Yap\
            </button>\
          </div>\
        )\}\
      </div>\
      <p className="text-center text-xs text-gray-500 mt-3">Yapay zeka yan\uc0\u305 labilir. L\'fctfen uzman g\'f6r\'fc\u351 \'fc de al\u305 n\u305 z.</p>\
    </div>\
  );\
\};\
\
// 3. REHBER TABI\
const GuideTab = (\{ setShowPremiumModal \}) => (\
  <div className="p-4 space-y-4">\
    <div className="bg-gradient-to-r from-blue-900 to-neutral-900 p-6 rounded-xl border border-blue-500/30 flex justify-between items-center">\
      <div>\
        <h3 className="font-bold text-lg">\uc0\u304 \u351 aret K\'fct\'fcphanesi</h3>\
        <p className="text-xs text-blue-200 mt-1">1,500+ \uc0\u304 \u351 aret ve Anlam\u305 </p>\
      </div>\
      <BookOpen size=\{32\} className="text-blue-400 opacity-50" />\
    </div>\
\
    <div className="space-y-2">\
      \{['Oyma \uc0\u304 \u351 aretleri', 'Hayvan Fig\'fcrleri', 'Mezar Yap\u305 lar\u305 ', 'Do\u287 al Olu\u351 umlar', 'Tuzakl\u305  \u304 \u351 aretler (VIP)'].map((item, i) => (\
        <button \
          key=\{i\}\
          onClick=\{() => i === 4 ? setShowPremiumModal(true) : null\}\
          className="w-full bg-neutral-800 p-4 rounded-lg flex items-center justify-between hover:bg-neutral-700 transition-colors border border-white/5"\
        >\
          <div className="flex items-center gap-3">\
            <span className="w-8 h-8 rounded-full bg-neutral-700 flex items-center justify-center text-xs font-bold text-gray-400">\
              \{i+1\}\
            </span>\
            <span className=\{i === 4 ? "text-yellow-500 font-bold" : "text-gray-200"\}>\{item\}</span>\
          </div>\
          \{i === 4 ? <Crown size=\{16\} className="text-yellow-500" /> : <ChevronRight size=\{16\} className="text-gray-500" />\}\
        </button>\
      ))\}\
    </div>\
    \
    \{/* Reklam Alan\uc0\u305  Sim\'fclasyonu */\}\
    <div className="w-full h-24 bg-neutral-800 border-2 border-dashed border-neutral-700 rounded-xl flex items-center justify-center flex-col mt-6">\
      <span className="text-xs text-gray-500 font-bold">REKLAM ALANI</span>\
      <span className="text-[10px] text-gray-600">Google AdSense Buraya Gelecek</span>\
    </div>\
  </div>\
);\
\
// 4. PROFIL TABI\
const ProfileTab = (\{ setShowPremiumModal \}) => (\
  <div className="p-4">\
    <div className="flex items-center gap-4 mb-8">\
      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-500 to-yellow-700 p-1">\
        <div className="w-full h-full rounded-full bg-neutral-800 flex items-center justify-center">\
          <User size=\{32\} className="text-gray-400" />\
        </div>\
      </div>\
      <div>\
        <h2 className="text-xl font-bold">Misafir Kullan\uc0\u305 c\u305 </h2>\
        <button onClick=\{() => setShowPremiumModal(true)\} className="text-yellow-500 text-sm font-medium flex items-center gap-1 mt-1">\
          <Crown size=\{12\} /> Pro \'dcyeli\uc0\u287 e Ge\'e7\
        </button>\
      </div>\
    </div>\
\
    <div className="bg-neutral-800 rounded-xl overflow-hidden border border-white/5">\
      <ProfileItem icon=\{Share2\} text="Arkada\uc0\u351 lar\u305 n\u305  Davet Et" />\
      <ProfileItem icon=\{Info\} text="Hakk\uc0\u305 m\u305 zda" />\
      <div className="h-px bg-white/5 mx-4"></div>\
      <ProfileItem icon=\{Menu\} text="Ayarlar" />\
      <button className="w-full p-4 text-left text-red-400 hover:bg-white/5 text-sm font-medium flex items-center gap-3">\
        \'c7\uc0\u305 k\u305 \u351  Yap\
      </button>\
    </div>\
  </div>\
);\
\
const ProfileItem = (\{ icon: Icon, text \}) => (\
  <button className="w-full p-4 flex items-center gap-3 hover:bg-white/5 transition-colors">\
    <Icon size=\{18\} className="text-gray-400" />\
    <span className="text-sm text-gray-200">\{text\}</span>\
    <ChevronRight size=\{16\} className="text-gray-500 ml-auto" />\
  </button>\
);}