import { Leaf } from 'lucide-react';
import type { Listing } from '../lib/types';

interface ListingCardProps {
  listing: Listing;
  onClick: () => void;
}

export default function ListingCard({ listing, onClick }: ListingCardProps) {
  const conditionLabels = {
    'new': 'มือหนึ่ง',
    'like-new': 'ใช้น้อย',
    'good': 'สภาพดี',
    'fair': 'สภาพพอใช้',
  };

  const conditionColors = {
    'new': 'bg-green-500',
    'like-new': 'bg-green-400',
    'good': 'bg-yellow-400',
    'fair': 'bg-orange-400',
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="aspect-[2/3] bg-gray-200 relative">
        <img
          src={listing.image || 'https://via.placeholder.com/300x450?text=No+Image'}
          alt={listing.title}
          className="w-full h-full object-cover"
        />
        {listing.carbon.is_offset && (
          <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <Leaf size={12} />
            Carbon
          </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-lg font-bold text-green-600">
            ฿{listing.price.toLocaleString()}
          </span>
          <span className={`text-xs px-2 py-1 rounded ${conditionColors[listing.condition]} text-white`}>
            {conditionLabels[listing.condition]}
          </span>
        </div>
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">
          {listing.title}
        </h3>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <span>⭐ {listing.seller.rating.toFixed(1)}</span>
          </div>
          <span>📍 {listing.seller.location}</span>
        </div>
        <div className="mt-2 text-xs text-gray-400">
          {listing.interested_count} สนใจ
        </div>
      </div>
    </div>
  );
}
