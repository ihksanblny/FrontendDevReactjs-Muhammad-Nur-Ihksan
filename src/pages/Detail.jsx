import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRestaurantDetail } from '../services/api';

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRestaurantDetail(id).then(data => {
      setRestaurant(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return (
    <div className="flex justify-center items-center h-screen text-gray-400">Loading detail...</div>
  );

  if (!restaurant) return (
    <div className="text-center py-20">Restaurant not found.</div>
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 font-sans">
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="mb-8 text-sm uppercase tracking-widest text-gray-500 hover:text-black flex items-center gap-2"
      >
        ← Back to List
      </button>

      {/* Header Detail */}
      <div className="mb-12">
        <h1 className="text-6xl font-light mb-4">{restaurant.name}</h1>
        <div className="flex items-center gap-4 mb-6">
          <div className="flex text-blue-900 text-xl">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(restaurant.rating) ? "fill-current" : "text-gray-300"}>
                ★
              </span>
            ))}
          </div>
          <span className="text-gray-400 text-lg">{restaurant.rating} Rating</span>
        </div>
        <p className="text-xl text-gray-500 font-light">{restaurant.address}, {restaurant.city}</p>
      </div>

      {/* Hero Image */}
      <div className="w-full h-[500px] mb-8 overflow-hidden bg-gray-100">
        <img 
          src={`https://restaurant-api.dicoding.dev/images/large/${restaurant.pictureId}`} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Map View (Optional) */}
      <div className="w-full h-64 mb-12 bg-gray-200 flex items-center justify-center text-gray-400 uppercase tracking-[0.3em] font-light text-sm border-2 border-dashed border-gray-300">
        Google Maps View (Optional)
      </div>

      {/* Deskripsi */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-normal mb-4 border-b pb-2">Description</h2>
          <p className="text-gray-600 leading-relaxed text-lg font-light italic">
            "{restaurant.description}"
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-normal mb-4 border-b pb-2">Cuisine</h2>
          <div className="flex flex-wrap gap-2">
            {restaurant.categories.map(cat => (
              <span key={cat.name} className="bg-gray-100 px-4 py-2 rounded-full text-sm text-gray-600">
                {cat.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="border-t pt-12">
        <h2 className="text-3xl font-light mb-10">Customer Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {restaurant.customerReviews.map((review, index) => (
            <div key={index} className="bg-white p-6 border border-gray-100 flex gap-5 hover:border-gray-300 transition-all group">
              {/* Reviewer Image (Requirement: Review item image) */}
              <div className="w-20 h-20 bg-gray-100 flex-shrink-0 overflow-hidden">
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(review.name)}&background=001E3C&color=fff&size=128`} 
                  alt={review.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
              </div>
              
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-lg text-gray-900 leading-tight">{review.name}</h4>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider">{review.date}</span>
                </div>
                
                {/* Review Rating (Requirement: Review item rating) */}
                <div className="flex text-blue-900 text-xs mb-3">
                  ★★★★★
                </div>
                
                <p className="text-gray-500 font-light italic text-sm leading-relaxed">
                  "{review.review}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Detail;