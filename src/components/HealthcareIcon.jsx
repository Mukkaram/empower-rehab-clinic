import React from 'react';
import { 

  ClipboardCheck, 
  CalendarCheck, 
  Stethoscope, 
  HeartPulse, 
  Target, 
  TrendingUp, 
  Users, 
  Quote, 
  MessageSquare, 
  MessageCircle, 
  BookOpen, 
  Newspaper, 
  FileText, 
  HelpCircle, 
  MapPin, 
  Map, 
  Route, 
  Cross,
  ShieldCheck,
  Activity,
  Brain,
  Sparkles,
  Accessibility,
  Gauge
} from 'lucide-react';

// Central registry mapping section names/keys to Lucide components
const iconMap = {
  // Original List
  assess: ClipboardCheck,
  plan: CalendarCheck,
  treat: Stethoscope,
  recover: HeartPulse,
  focus: Target,
  result: TrendingUp,
  team: Users,
  testimonials: Quote,
  remarks: MessageSquare,
  comments: MessageCircle,
  blogs: BookOpen,
  news: Newspaper,
  articles: FileText,
  faqs: HelpCircle,
  location: MapPin,
  map: Map,
  route: Route,
  health_corner: Cross,

  // Additional Concepts
  choose_us: ShieldCheck,
  get_moving: Activity,
  core_expertise: Brain,
  specialized: Sparkles,
  rehabilitation: Accessibility,

  // Arc / Gauge Fallback
  arc: Gauge 
};

export default function HealthcareIcon({ 
  name, 
  className = "w-16 h-9 mt-4 mx-auto", 
  color = "#149EAE",
  strokeWidth="1"
}) 
{
  // Fall back to Stethoscope if key isn't found
  const IconComponent = iconMap[name?.toLowerCase()] || Stethoscope;

  return <IconComponent className={className} stroke={color} strokeWidth={strokeWidth} />;
}