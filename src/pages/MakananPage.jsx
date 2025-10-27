// src/pages/MakananPage.jsx
import { useState, useEffect, useMemo } from "react";
import { Search, Utensils } from "lucide-react"; // Only Utensils needed here
import { ResepMakanan } from "../data/makanan"; // Import only Makanan data
import RecipeGrid from "../components/makanan/RecipeGrid";
import Pagination from "../components/common/Pagination";

export default function MakananPage({
  onSelectRecipe,
  onToggleFavorite,
  favoriteRecipes,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3; // Max 3 recipes per page

  // Get only Makanan recipes
  const allMakananRecipes = useMemo(() => {
    return Object.values(ResepMakanan.resep).map((recipe) => ({
      ...recipe,
      type: "Makanan", // Ensure type is set
    }));
  }, []);

  // Filter based on search query
  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const finalFiltered =
      searchQuery.trim() === ""
        ? allMakananRecipes // Start with all makanan recipes
        : allMakananRecipes.filter((recipe) =>
            recipe.name.toLowerCase().includes(lowercasedQuery)
          );

    setFilteredRecipes(finalFiltered);
    setCurrentPage(1); // Reset page on search
  }, [searchQuery, allMakananRecipes]);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRecipes.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Search Bar */}
        <div className="mb-8 md:mb-12">
          <div className="relative max-w-lg mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari resep makanan..." // Specific placeholder
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>
        </div>

        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 flex items-center justify-center gap-3">
            <Utensils className="inline-block h-8 w-8 md:h-10 md:w-10 text-blue-600" />{" "}
            Jelajahi Resep Makanan
          </h1>
          <p className="text-slate-500 mt-2">
            Temukan inspirasi masakan Nusantara favoritmu.
          </p>
        </div>

        {/* Recipe Grid */}
        <RecipeGrid
          recipes={currentItems}
          onSelectRecipe={onSelectRecipe}
          onToggleFavorite={onToggleFavorite}
          favoriteRecipes={favoriteRecipes}
          isFavoritePage={false} // This is not the favorite page
        />

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        )}
      </main>
    </div>
  );
}
