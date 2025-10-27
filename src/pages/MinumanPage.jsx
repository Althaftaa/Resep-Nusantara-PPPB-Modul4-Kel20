// src/pages/MinumanPage.jsx
import { useState, useEffect, useMemo } from "react";
import { Search, GlassWater } from "lucide-react"; // Only GlassWater needed here
import { ResepMinuman } from "../data/minuman"; // Import only Minuman data
import RecipeGrid from "../components/makanan/RecipeGrid"; // Reuse the same grid component
import Pagination from "../components/common/Pagination";

export default function MinumanPage({
  onSelectRecipe,
  onToggleFavorite,
  favoriteRecipes,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3; // Max 3 recipes per page

  // Get only Minuman recipes
  const allMinumanRecipes = useMemo(() => {
    return Object.values(ResepMinuman.resep).map((recipe) => ({
      ...recipe,
      type: "Minuman", // Ensure type is set
    }));
  }, []);

  // Filter based on search query
  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const finalFiltered =
      searchQuery.trim() === ""
        ? allMinumanRecipes // Start with all minuman recipes
        : allMinumanRecipes.filter((recipe) =>
            recipe.name.toLowerCase().includes(lowercasedQuery)
          );

    setFilteredRecipes(finalFiltered);
    setCurrentPage(1); // Reset page on search
  }, [searchQuery, allMinumanRecipes]);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRecipes.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-teal-50 pb-20 md:pb-8">
      {" "}
      {/* Adjusted background gradient */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        {/* Search Bar */}
        <div className="mb-8 md:mb-12">
          <div className="relative max-w-lg mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari resep minuman..." // Specific placeholder
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors" // Adjusted focus color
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
            <GlassWater className="inline-block h-8 w-8 md:h-10 md:w-10 text-green-600" />{" "}
            Jelajahi Resep Minuman
          </h1>
          <p className="text-slate-500 mt-2">
            Temukan inspirasi minuman Nusantara yang menyegarkan.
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
