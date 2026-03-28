import { useState, useEffect } from 'react';
import { getRestaurants, searchRestaurants } from '../services/api';
import RestaurantCard from '../components/RestaurantCard';
import FilterBar from '../components/FilterBar';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [filters, setFilters] = useState({
    openNow: false,
    price: '',
    category: ''
  });

  useEffect(() => {
    if (filters.category) {
      searchRestaurants(filters.category).then(data => setRestaurants(data));
    } else {
      getRestaurants().then(data => setRestaurants(data));
    }
    // Reset load more when category changes
    setVisibleCount(8);
  }, [filters.category]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearAllFilters = () => {
    setFilters({ openNow: false, price: '', category: '' });
  };

  // Logic Filtering (Client Side)
  const filteredRestaurants = restaurants.filter(res => {
    if (filters.openNow && res.rating <= 4) return false;
    // Karena API tidak ada price, kita skip dulu filter price di sini
    // atau gunakan dummy logic jika mau
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 font-sans">
      <h1 className="text-5xl font-light mb-4">Restaurants</h1>
      <p className="text-gray-500 max-w-2xl mb-12 text-lg font-light leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
        tempor incididunt ut labore et dolore magna aliqua.
      </p>

      <FilterBar 
        filters={filters} 
        onFilterChange={handleFilterChange} 
        onClearAll={clearAllFilters}
      />

      <h2 className="text-3xl font-light mb-8">All Restaurants</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
        {filteredRestaurants.slice(0, visibleCount).map((res) => (
          <RestaurantCard key={res.id} restaurant={res} />
        ))}
      </div>

      {visibleCount < filteredRestaurants.length && (
        <div className="flex justify-center mt-12 mb-20">
          <button 
            onClick={() => setVisibleCount(prev => prev + 8)}
            className="px-16 py-3 border border-[#001E3C] text-[#001E3C] text-sm tracking-[0.2em] uppercase hover:bg-[#001E3C] hover:text-white transition-all duration-300"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;