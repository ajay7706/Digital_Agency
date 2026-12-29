import {
  Code2,
  BrainCircuit,
  Users,
  TrendingUp,
  ShieldCheck,
  Layers,
  Globe2,
  BarChart3,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Building2,
  Landmark,
  Cpu,
  Briefcase,
  Rocket,
  Factory,
} from 'lucide-react';

const iconMap = {
  Code2,
  BrainCircuit,
  Users,
  TrendingUp,
  ShieldCheck,
  Layers,
  Globe2,
  BarChart3,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Building2,
  Landmark,
  Cpu,
  Briefcase,
  Rocket,
  Factory,
};

export function ServiceIcon({ name, className = 'h-5 w-5' }) {
  const Icon = iconMap[name] || Layers;
  return <Icon className={className} aria-hidden="true" />;
}
