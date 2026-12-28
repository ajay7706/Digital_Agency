import { Camera, Layers, Search, Target, Share2, BarChart3 } from 'lucide-react';

const iconMap = {
  Camera,
  Layers,
  Search,
  Target,
  Share2,
  BarChart3,
};

export function ServiceIcon({ name, className = 'h-5 w-5' }) {
  const Icon = iconMap[name] || Layers;
  return <Icon className={className} aria-hidden="true" />;
}
