import { useState } from 'react';
import { Leaf, TrendingUp, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { CarbonDashboard, CarbonCredit } from '../lib/types';

export default function CarbonPage() {
  const navigate = useNavigate();
  const [dashboard] = useState<CarbonDashboard | null>(null);
  const [credits] = useState<CarbonCredit[]>([]);

  const handleBuyCredits = () => {
    navigate('/carbon/marketplace');
  };

  const handlePurchaseCredit = async (credit: CarbonCredit) => {
    alert(`Purchasing ${credit.co2_kg}kg for $${credit.price_usd}`);
  };

  return (
    <div className="pb-20">
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Leaf className="text-green-500" size={24} />
          <h1 className="text-lg font-bold">Carbon Dashboard</h1>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 mb-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {dashboard?.total_co2_kg.toFixed(2) || '0.00'}
              </div>
              <div className="text-xs text-gray-600">Total CO2</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">
                {dashboard?.offset_co2_kg.toFixed(2) || '0.00'}
              </div>
              <div className="text-xs text-gray-600">Offset</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {dashboard?.net_co2_kg.toFixed(2) || '0.00'}
              </div>
              <div className="text-xs text-gray-600">Net</div>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Carbon Score</span>
            <span className={`font-bold ${dashboard?.carbon_score || 0 >= 70 ? 'text-green-600' : 'text-red-600'}`}>
              {dashboard?.score_label || '❌ High Emitter'}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div
              className="bg-green-500 h-3 rounded-full transition-all"
              style={{ width: `${dashboard?.carbon_score || 0}%` }}
            />
          </div>
          <div className="text-right text-sm text-gray-600">
            {dashboard?.carbon_score || 0}/100
          </div>
        </div>

        <button
          onClick={handleBuyCredits}
          className="w-full bg-green-500 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2"
        >
          <ShoppingCart size={20} />
          Buy Carbon Credits
        </button>
      </div>

      <div className="p-4">
        <h2 className="font-bold mb-3 flex items-center gap-2">
          <TrendingUp size={20} />
          Recent Shipments
        </h2>
        <div className="space-y-2">
          {dashboard?.recent_calculations?.slice(0, 5).map((calc, index) => (
            <div key={index} className="bg-white rounded-lg p-3 shadow-sm">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{calc.reference_id}</span>
                <span className="text-gray-600">{calc.co2_kg.toFixed(2)}kg</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {calc.transport_mode} • {calc.distance_km}km
              </div>
            </div>
          )) || (
            <div className="text-center text-gray-500 py-4">
              No recent shipments
            </div>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200">
        <h2 className="font-bold mb-3">Available Credits</h2>
        <div className="space-y-2">
          {credits.slice(0, 3).map((credit) => (
            <div
              key={credit.id}
              className="bg-white rounded-lg p-3 shadow-sm flex items-center justify-between"
            >
              <div>
                <div className="font-medium">{credit.co2_kg.toFixed(2)}kg CO2</div>
                <div className="text-sm text-green-600">${credit.price_usd.toFixed(2)}</div>
              </div>
              <button
                onClick={() => handlePurchaseCredit(credit)}
                className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm"
              >
                Buy
              </button>
            </div>
          )) || (
            <div className="text-center text-gray-500 py-4">
              No credits available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
