import { useNavigate } from 'react-router-dom';
import ListingCard from '../components/ListingCard';
import type { Listing } from '../lib/types';

// Mock data
const mockListings: Listing[] = [
  {
    id: '1',
    title: 'iPhone 11 128GB สภาพดี ไม่มีรอย',
    price: 15000,
    currency: 'THB',
    image: 'https://via.placeholder.com/300x450?text=iPhone+11',
    condition: 'good',
    seller: { name: 'Somchai', rating: 4.8, location: 'Bangkok' },
    carbon: { co2_kg: 0.5, is_offset: true },
    interested_count: 503,
    description: 'iPhone 11 128GB สภาพดี ไม่มีรอย แบตเตอรี่ 85%',
  },
  {
    id: '2',
    title: 'MacBook Air M1 2020 สภาพใหม่',
    price: 35000,
    currency: 'THB',
    image: 'https://via.placeholder.com/300x450?text=MacBook',
    condition: 'new',
    seller: { name: 'Nattapong', rating: 4.9, location: 'Chiang Mai' },
    carbon: { co2_kg: 2.3, is_offset: false },
    interested_count: 127,
    description: 'MacBook Air M1 2020 สภาพใหม่ ยังอยู่ในกล่อง',
  },
  {
    id: '3',
    title: 'Sony WH-1000XM4 หูฟังตัดเสียง',
    price: 6500,
    currency: 'THB',
    image: 'https://via.placeholder.com/300x450?text=Sony+Headphones',
    condition: 'like-new',
    seller: { name: 'Siriporn', rating: 4.7, location: 'Phuket' },
    carbon: { co2_kg: 0.8, is_offset: true },
    interested_count: 89,
    description: 'Sony WH-1000XM4 หูฟังตัดเสียง ใช้ไปแค่ 2 เดือน',
  },
  {
    id: '4',
    title: 'Nintendo Switch OLED สภาพดี',
    price: 12000,
    currency: 'THB',
    image: 'https://via.placeholder.com/300x450?text=Switch+OLED',
    condition: 'good',
    seller: { name: 'Kamol', rating: 4.6, location: 'Bangkok' },
    carbon: { co2_kg: 1.2, is_offset: false },
    interested_count: 234,
    description: 'Nintendo Switch OLED สภาพดี มาพร้อม Joy-Con',
  },
];

export default function Feed() {
  const navigate = useNavigate();

  const handleCardClick = (listing: Listing) => {
    navigate(`/listing/${listing.id}`);
  };

  return (
    <div className="pb-20">
      <div className="grid grid-cols-2 gap-3 p-3">
        {mockListings.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            onClick={() => handleCardClick(listing)}
          />
        ))}
      </div>
    </div>
  );
}
