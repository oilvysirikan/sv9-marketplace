import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Heart, Share2 } from 'lucide-react';
import CarbonBadge from '../components/CarbonBadge';
import type { Listing } from '../lib/types';

const mockListing: Listing = {
  id: '1',
  title: 'iPhone 11 128GB สภาพดี ไม่มีรอย',
  price: 15000,
  currency: 'THB',
  image: 'https://via.placeholder.com/400x600?text=iPhone+11',
  condition: 'good',
  seller: { name: 'Somchai', rating: 4.8, location: 'Bangkok' },
  carbon: { co2_kg: 0.5, is_offset: true },
  interested_count: 503,
  description: 'iPhone 11 128GB สภาพดี ไม่มีรอย แบตเตอรี่ 85% มีกล่องและอุปกรณ์ครบ',
};

export default function ListingDetail() {
  const navigate = useNavigate();

  const conditionLabels = {
    'new': 'มือหนึ่ง',
    'like-new': 'ใช้น้อย',
    'good': 'สภาพดี',
    'fair': 'สภาพพอใช้',
  };

  return (
    <div className="pb-24">
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Share2 size={24} />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Heart size={24} />
            </button>
          </div>
        </div>
      </div>

      <div className="aspect-[2/3] bg-gray-200">
        <img
          src={mockListing.image}
          alt={mockListing.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 bg-white">
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-green-600">
            ฿{mockListing.price.toLocaleString()}
          </span>
          <CarbonBadge
            co2_kg={mockListing.carbon.co2_kg}
            is_offset={mockListing.carbon.is_offset}
          />
        </div>

        <h1 className="text-lg font-semibold mb-2">{mockListing.title}</h1>

        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <span>⭐ {mockListing.seller.rating.toFixed(1)}</span>
          <span>•</span>
          <span>📍 {mockListing.seller.location}</span>
          <span>•</span>
          <span>{conditionLabels[mockListing.condition]}</span>
        </div>

        <div className="border-t border-gray-200 pt-4 mb-4">
          <h2 className="font-semibold mb-2">รายละเอียดสินค้า</h2>
          <p className="text-gray-700 text-sm">{mockListing.description}</p>
        </div>

        <div className="border-t border-gray-200 pt-4 mb-4">
          <h2 className="font-semibold mb-2">ข้อมูลผู้ขาย</h2>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-300 rounded-full" />
            <div>
              <div className="font-medium">{mockListing.seller.name}</div>
              <div className="text-sm text-gray-500">⭐ {mockListing.seller.rating.toFixed(1)} • 50+ รีวิว</div>
            </div>
          </div>
        </div>

        <div className="text-sm text-gray-500 mb-4">
          {mockListing.interested_count} คนสนใจ
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50">
        <button className="w-full bg-green-500 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2">
          <MessageCircle size={20} />
          คุยกับผู้ขาย
        </button>
      </div>
    </div>
  );
}
