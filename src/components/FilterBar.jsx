const FilterBar = ({ onFilterChange, filters, onClearAll }) => {
  return (
    <div className="flex flex-wrap items-center justify-between border-y border-gray-200 py-4 mb-8">
      <div className="flex flex-wrap items-center gap-6">
        <span className="text-sm text-gray-500">Filter By:</span>
        
        {/* Open Now Radio */}
        <label className="flex items-center gap-2 cursor-pointer text-sm">
          <input 
            type="checkbox" 
            checked={filters.openNow}
            onChange={(e) => onFilterChange('openNow', e.target.checked)}
            className="w-4 h-4 accent-blue-900" 
          />
          Open Now
        </label>

        {/* Price Dropdown */}
        <select 
          className="bg-transparent border-b border-gray-300 text-sm py-1 focus:outline-none"
          value={filters.price}
          onChange={(e) => onFilterChange('price', e.target.value)}
        >
          <option value="">Price</option>
          <option value="$">$</option>
          <option value="$$">$$</option>
          <option value="$$$">$$$</option>
        </select>

        {/* Categories Dropdown */}
        <select 
          className="bg-transparent border-b border-gray-300 text-sm py-1 focus:outline-none"
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
        >
          <option value="">Categories</option>
          <option value="Italia">Italia</option>
          <option value="Modern">Modern</option>
          <option value="Sop">Sop</option>
        </select>
      </div>

      <button 
        onClick={onClearAll}
        className="text-xs uppercase tracking-widest text-gray-400 border border-gray-300 px-6 py-2 hover:bg-gray-50 transition-all font-light"
      >
        Clear All
      </button>
    </div>
  );
};

export default FilterBar;