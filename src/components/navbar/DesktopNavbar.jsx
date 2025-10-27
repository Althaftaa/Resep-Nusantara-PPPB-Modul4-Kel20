// src/components/navbar/DesktopNavbar.jsx
import logoUrl from "../../assets/LOGORN.png";
// Import ikon yang diperlukan
import { Heart, Utensils, GlassWater } from "lucide-react"; // Hapus User

export default function DesktopNavbar({ currentPage, onNavigate }) {
  // --- Sesuaikan navItems ---
  const navItems = [
    { id: "home", label: "Beranda" },
    // Tambahkan ikon Utensils untuk Makanan
    { id: "makanan", label: "Makanan", icon: Utensils },
    // Tambahkan ikon GlassWater untuk Minuman
    { id: "minuman", label: "Minuman", icon: GlassWater },
    { id: "favorites", label: "Favorit", icon: Heart },
    // Hapus ikon dari Profile
    { id: "profile", label: "Profile" },
  ];
  // -------------------------

  return (
    // Kelas sticky, z-index, backdrop-blur, bg-white/95 sudah bagus
    <nav className="hidden md:block shadow-lg border-b border-blue-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section - Tidak Perlu Diubah */}
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <img
                src={logoUrl}
                alt="Resep Nusantara Logo"
                className="w-12 h-12 object-contain filter drop-shadow-md transform transition-transform duration-300 group-hover:scale-110" //
              />
              <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping opacity-60" />{" "}
              {/* */}
              <div
                className="absolute -bottom-0.5 -left-0.5 w-1 h-1 bg-blue-300 rounded-full animate-ping opacity-50" //
                style={{ animationDelay: "300ms" }} //
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent">
                {" "}
                {/* */}
                Resep
              </h1>
              <h2 className="text-base font-semibold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 bg-clip-text text-transparent -mt-1">
                {" "}
                {/* */}
                Nusantara
              </h2>
            </div>
          </div>

          {/* Navigation Links */}
          {/* space-x-10 mungkin bisa disesuaikan jika perlu, tapi biasanya cukup baik */}
          <div className="flex items-center space-x-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                // Styling active/inactive state sudah sesuai dengan gambar
                className={`flex items-center px-4 py-3 text-base font-medium transition-all duration-200 border-b-2 ${
                  //
                  currentPage === item.id
                    ? "text-blue-600 border-blue-500" //
                    : "text-slate-600 border-transparent hover:text-blue-500 hover:border-blue-300" //
                }`}
              >
                {/* Render ikon HANYA JIKA item.icon ADA */}
                {item.icon && (
                  <item.icon
                    className={`w-5 h-5 mr-2 ${
                      //
                      // Styling fill untuk favorit saat aktif
                      currentPage === item.id && item.id === "favorites"
                        ? "fill-blue-600" //
                        : "fill-none" //
                    }`}
                    // Atur stroke untuk ikon lain saat aktif/tidak aktif
                    strokeWidth={currentPage === item.id ? 2 : 1.5}
                    // Beri warna stroke biru saat aktif (kecuali favorit yg di-fill)
                    stroke={
                      currentPage === item.id && item.id !== "favorites"
                        ? "currentColor"
                        : "currentColor"
                    }
                  />
                )}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
