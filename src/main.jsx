// src/main.jsx
import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import SplashScreen from "./pages/SplashScreen";
import HomePage from "./pages/HomePage";
// Hapus import ResepPage
// import ResepPage from "./pages/ResepPage";
// Tambahkan import untuk halaman Makanan dan Minuman
import MakananPage from "./pages/MakananPage";
import MinumanPage from "./pages/MinumanPage";
import FavoritesPage from "./pages/FavoritesPage"; // Halaman baru untuk favorit
import ProfilePage from "./pages/ProfilePage";
import DetailPage from "./pages/DetailPage";
import DesktopNavbar from "./components/navbar/DesktopNavbar";
import MobileNavbar from "./components/navbar/MobileNavbar";
import "./index.css";
import PWABadge from "./PWABadge";

function AppRoot() {
  const [showSplash, setShowSplash] = useState(true);
  // Default halaman bisa 'home' atau halaman lain jika diinginkan
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);

  // useEffect untuk memuat resep favorit dari localStorage
  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem("favoriteRecipes");
      if (storedFavorites) {
        setFavoriteRecipes(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Gagal memuat resep favorit dari localStorage:", error);
      setFavoriteRecipes([]); // Set ke array kosong jika ada error
    }
  }, []); // Dependensi kosong agar hanya berjalan sekali saat mount

  // Fungsi untuk menambah/menghapus resep dari daftar favorit
  const handleToggleFavorite = (recipe) => {
    const isFavorite = favoriteRecipes.some(
      (fav) => fav.id === recipe.id && fav.type === recipe.type
    );
    let updatedFavorites;

    if (isFavorite) {
      // Hapus dari favorit
      updatedFavorites = favoriteRecipes.filter(
        (fav) => !(fav.id === recipe.id && fav.type === recipe.type)
      );
    } else {
      // Tambah ke favorit
      updatedFavorites = [...favoriteRecipes, recipe];
    }

    setFavoriteRecipes(updatedFavorites);
    // Simpan ke localStorage
    try {
      localStorage.setItem("favoriteRecipes", JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error("Gagal menyimpan resep favorit ke localStorage:", error);
    }
  };

  // Fungsi saat splash screen selesai
  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  // Fungsi navigasi antar halaman utama
  const handleNavigation = (page) => {
    setCurrentPage(page);
    setSelectedRecipe(null); // Selalu kembali dari detail view saat navigasi
  };

  // Fungsi saat resep dipilih untuk dilihat detailnya
  const handleSelectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
  };

  // Fungsi untuk kembali dari halaman detail
  const handleBack = () => {
    setSelectedRecipe(null);
  };

  // Fungsi untuk merender halaman yang sedang aktif
  const renderCurrentPage = () => {
    // Jika ada resep yang dipilih, tampilkan halaman Detail
    if (selectedRecipe) {
      return <DetailPage recipe={selectedRecipe} onBack={handleBack} />;
    }

    // Jika tidak, tampilkan halaman sesuai state currentPage
    switch (currentPage) {
      case "home":
        return <HomePage />; // HomePage tidak perlu props resep lagi
      case "makanan": // Ganti 'resep' dengan 'makanan'
        return (
          <MakananPage
            onSelectRecipe={handleSelectRecipe}
            onToggleFavorite={handleToggleFavorite}
            favoriteRecipes={favoriteRecipes}
          />
        );
      case "minuman": // Tambahkan case untuk 'minuman'
        return (
          <MinumanPage
            onSelectRecipe={handleSelectRecipe}
            onToggleFavorite={handleToggleFavorite}
            favoriteRecipes={favoriteRecipes}
          />
        );
      case "favorites":
        return (
          <FavoritesPage
            favoriteRecipes={favoriteRecipes}
            onSelectRecipe={handleSelectRecipe}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case "profile":
        return <ProfilePage />;
      default:
        // Jika currentPage tidak cocok, kembali ke home
        return <HomePage />;
    }
  };

  // Tampilkan SplashScreen jika showSplash true
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Tampilan utama aplikasi
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Tampilkan Navbar hanya jika tidak sedang di halaman detail */}
      {!selectedRecipe && (
        <>
          <DesktopNavbar
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
          <MobileNavbar
            currentPage={currentPage}
            onNavigate={handleNavigation}
          />
        </>
      )}
      {/* Render konten halaman utama atau detail */}
      <main className="min-h-screen">{renderCurrentPage()}</main>
      {/* Komponen PWA Badge */}
      <PWABadge />
    </div>
  );
}

// Render aplikasi ke DOM
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>
);
