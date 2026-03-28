import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  // Mock data rating karena API Kadang tidak memberikan rating numerik yang pas untuk bintang
  const rating = Math.floor(restaurant.rating || 4); 

  return (
    <div className="flex flex-col h-full mb-8">
      {/* Image */}
      <div className="aspect-square w-full bg-gray-200 mb-3 overflow-hidden">
        <img 
          src={`https://restaurant-api.dicoding.dev/images/medium/${restaurant.pictureId}`} 
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>

      {/* Info */}
      <h3 className="text-lg font-medium leading-tight mb-1 line-clamp-2 min-h-[3rem]">
        {restaurant.name}
      </h3>

      {/* Stars */}
      <div className="flex text-blue-900 mb-2">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? "fill-current" : "text-gray-300"}>
            ★
          </span>
        ))}
      </div>

      {/* Sub-info */}
      <div className="flex justify-between items-center text-[11px] text-gray-500 uppercase tracking-widest mb-4">
        <span>{restaurant.categories?.[0]?.name || "CUISINE"} • $$$</span>
        <div className="flex items-center gap-1">
          <span className={`w-2 h-2 rounded-full ${restaurant.rating > 4 ? 'bg-green-500' : 'bg-red-500'}`}></span>
          <span>{restaurant.rating > 4 ? 'OPEN NOW' : 'CLOSED'}</span>
        </div>
      </div>

      {/* Button */}
      <Link 
        to={`/detail/${restaurant.id}`}
        className="mt-auto w-full bg-[#001E3C] text-white text-center py-3 text-xs tracking-widest hover:bg-blue-950 transition-colors uppercase"
      >
        Learn More
      </Link>
    </div>
  );
};

export default RestaurantCard;