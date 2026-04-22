import { useState } from 'react';
import { Truck, Leaf } from 'lucide-react';
import { api } from '../lib/api';
import type { LogisticsQuote } from '../lib/types';

const cities = ['Bangkok', 'Chiang Mai', 'Phuket', 'Khon Kaen', 'Rayong'];

export default function LogisticsPage() {
  const [origin, setOrigin] = useState('Bangkok');
  const [destination, setDestination] = useState('Chiang Mai');
  const [weight, setWeight] = useState('2.5');
  const [quotes, setQuotes] = useState<LogisticsQuote[]>([]);
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const result = await api.getQuotes(origin, destination, parseFloat(weight));
      setQuotes(result);
    } catch (error) {
      console.error('Failed to get quotes:', error);
    }
    setLoading(false);
  };

  const handleBook = async (quote: LogisticsQuote) => {
    alert(`Booking ${quote.provider} for ฿${quote.price}`);
  };

  return (
    <div className="pb-20">
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Truck className="text-green-500" size={24} />
          <h1 className="text-lg font-bold">Shipping Calculator</h1>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">From</label>
            <select
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-1 block">To</label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-1 block">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg"
              placeholder="2.5"
            />
          </div>

          <button
            onClick={handleCalculate}
            disabled={loading}
            className="w-full bg-green-500 text-white py-3 rounded-lg font-medium disabled:bg-gray-400"
          >
            {loading ? 'Calculating...' : 'Calculate Quotes'}
          </button>
        </div>
      </div>

      {quotes.length > 0 && (
        <div className="p-4 space-y-3">
          {quotes.map((quote, index) => {
            const medals = ['🥇 ถูกสุด', '🥈 สมดุล', '🥉 เร็วสุด'];
            return (
              <div
                key={quote.provider}
                className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{medals[index]}</span>
                  <span className="text-sm text-gray-500">{quote.provider_code}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-green-600">
                    ฿{quote.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-gray-500">{quote.eta_days} วัน</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Leaf size={14} />
                    <span>CO2: {quote.co2_kg.toFixed(2)}kg</span>
                  </div>
                  <button
                    onClick={() => handleBook(quote)}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    Book
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
