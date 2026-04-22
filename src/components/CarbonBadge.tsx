import { Leaf } from 'lucide-react';

interface CarbonBadgeProps {
  co2_kg: number;
  is_offset: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function CarbonBadge({ co2_kg, is_offset, size = 'md' }: CarbonBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  };

  const iconSize = {
    sm: 12,
    md: 14,
    lg: 16,
  };

  if (!is_offset) {
    return (
      <div className={`${sizeClasses[size]} bg-gray-200 text-gray-600 rounded-full flex items-center gap-1`}>
        <span>{co2_kg.toFixed(2)}kg CO₂</span>
      </div>
    );
  }

  return (
    <div className={`${sizeClasses[size]} bg-green-500 text-white rounded-full flex items-center gap-1`}>
      <Leaf size={iconSize[size]} />
      <span>Carbon Neutral</span>
    </div>
  );
}
