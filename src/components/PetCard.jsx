import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';

const PetCard = ({ pet }) => {
  const { _id, name, breed, age, gender, location, status, images } = pet;

  // Placeholder image if not provided
  const imageUrl = images && images.length > 0 
    ? images[0] 
    : 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600';

  const statusColors = {
    available: 'bg-green-100 text-green-800 border-green-200',
    pending: 'bg-amber-100 text-amber-800 border-amber-200',
    adopted: 'bg-blue-100 text-blue-800 border-blue-200',
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group animate-fade-in-up">
      {/* Pet Photo */}
      <div className="relative aspect-video w-full overflow-hidden bg-gray-50">
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Status Badge */}
        <span
          className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border shadow-sm uppercase tracking-wider ${
            statusColors[status] || statusColors.available
          }`}
        >
          {status}
        </span>
        <span className="absolute top-3 right-3 text-xs font-semibold bg-black/60 text-white backdrop-blur px-2.5 py-1 rounded-full uppercase tracking-wider">
          {gender}
        </span>
      </div>

      {/* Info details */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800 truncate" id={`pet-name-${_id}`}>
            {name}
          </h3>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">
            {age}
          </span>
        </div>

        <p className="text-gray-500 text-sm font-semibold mb-3">{breed}</p>

        <div className="flex items-center text-gray-400 text-xs gap-1 mb-5 mt-auto">
          <MapPin className="h-3.5 w-3.5 text-primary-500 shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        {/* View Profile Button */}
        <Link
          to={`/pets/${_id}`}
          className="w-full flex items-center justify-center gap-1.5 bg-primary-50 hover:bg-primary-600 text-primary-700 hover:text-white font-semibold py-2.5 px-4 rounded-xl transition duration-300 text-sm group/btn"
          id={`view-pet-${_id}`}
        >
          <span>View Profile</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
        </Link>
      </div>
    </div>
  );
};

export default PetCard;
