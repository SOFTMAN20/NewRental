/**
 * OPPORTUNITY CARD COMPONENT
 * ==========================
 * 
 * Modern, polished card for displaying opportunity listings
 * Supports: Jobs, Scholarships, Internships, Field Opportunities, Grants
 */

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Briefcase, GraduationCap, Building2, Globe, 
  MapPin, Calendar, Clock, Heart, Eye,
  DollarSign, TrendingUp, Sparkles, ArrowUpRight
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface OpportunityCardProps {
  id: string;
  title: string;
  type: 'job' | 'scholarship' | 'internship' | 'field_opportunity' | 'grant';
  organization_name: string;
  organization_logo?: string;
  location: string;
  is_remote: boolean;
  compensation_type?: string;
  compensation_amount?: string;
  application_deadline: string;
  application_url: string;
  description: string;
  is_featured?: boolean;
  views_count?: number;
  isFavorited?: boolean;
  onToggleFavorite?: (id: string) => void;
  created_at: string;
}

// Modern type configuration with gradients and colors
const TYPE_CONFIG = {
  job: {
    icon: Briefcase,
    label: 'Job',
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    gradient: 'from-blue-500 to-blue-600',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  scholarship: {
    icon: GraduationCap,
    label: 'Scholarship',
    badge: 'bg-purple-50 text-purple-700 border-purple-200',
    gradient: 'from-purple-500 to-pink-500',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  internship: {
    icon: Building2,
    label: 'Internship',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    gradient: 'from-emerald-500 to-teal-500',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  grant: {
    icon: TrendingUp,
    label: 'Grant & Funding',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    gradient: 'from-rose-500 to-pink-500',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
  },
  field_opportunity: {
    icon: Globe,
    label: 'Field Opportunity',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    gradient: 'from-amber-500 to-orange-500',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
};

const OpportunityCard: React.FC<OpportunityCardProps> = ({
  id,
  title,
  type,
  organization_name,
  organization_logo,
  location,
  is_remote,
  compensation_type,
  compensation_amount,
  application_deadline,
  application_url,
  description,
  is_featured,
  views_count,
  isFavorited,
  onToggleFavorite,
  created_at,
}) => {
  const typeConfig = TYPE_CONFIG[type];
  const TypeIcon = typeConfig.icon;

  // Calculate days until deadline - handle invalid dates gracefully
  const deadlineDate = new Date(application_deadline);
  const isValidDate = !isNaN(deadlineDate.getTime()) && application_deadline && !application_deadline.toLowerCase().includes('check') && !application_deadline.toLowerCase().includes('rolling');
  
  const daysUntilDeadline = isValidDate ? Math.ceil(
    (deadlineDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  ) : null;
  
  const isUrgent = daysUntilDeadline !== null && daysUntilDeadline <= 7 && daysUntilDeadline > 0;
  const isExpired = daysUntilDeadline !== null && daysUntilDeadline < 0;

  return (
    <Card className={`group relative h-full overflow-hidden border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
      is_featured 
        ? 'border-purple-200 bg-gradient-to-br from-purple-50/50 to-pink-50/50' 
        : 'border-gray-200 hover:border-gray-300'
    }`}>
      {/* Top gradient accent line */}
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${typeConfig.gradient}`} />

      {/* Featured badge */}
      {is_featured && (
        <div className="absolute right-4 top-4 z-10">
          <Badge className="border-purple-200 bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg">
            <Sparkles className="mr-1 h-3 w-3" />
            Featured
          </Badge>
        </div>
      )}

      <CardContent className="flex h-full flex-col p-6">
        {/* Header: Logo + Badge + Favorite */}
        <div className="mb-4 flex items-start gap-4">
          {/* Organization Logo */}
          <div className="relative flex-shrink-0">
            {organization_logo ? (
              <div className="h-14 w-14 overflow-hidden rounded-xl border-2 border-white shadow-md ring-2 ring-gray-100">
                <img
                  src={organization_logo}
                  alt={organization_name}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 border-white shadow-md ring-2 ring-gray-100 ${typeConfig.iconBg}`}>
                <TypeIcon className={`h-7 w-7 ${typeConfig.iconColor}`} />
              </div>
            )}
          </div>

          {/* Type Badge and Favorite */}
          <div className="flex flex-1 items-start justify-between gap-2">
            <div>
              <Badge className={`border ${typeConfig.badge} font-semibold`}>
                <TypeIcon className="mr-1.5 h-3.5 w-3.5" />
                {typeConfig.label}
              </Badge>
            </div>

            {/* Favorite Button */}
            {onToggleFavorite && (
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.preventDefault();
                  onToggleFavorite(id);
                }}
                className={`h-9 w-9 rounded-full transition-all ${
                  isFavorited 
                    ? 'bg-red-50 text-red-500 hover:bg-red-100' 
                    : 'text-gray-400 hover:bg-gray-100 hover:text-red-500'
                }`}
              >
                <Heart
                  className={`h-5 w-5 transition-transform hover:scale-110 ${
                    isFavorited ? 'fill-red-500' : ''
                  }`}
                />
              </Button>
            )}
          </div>
        </div>

        {/* Organization Name */}
        <p className="mb-2 text-sm font-semibold text-gray-600">{organization_name}</p>

        {/* Title - clickable */}
        <a 
          href={application_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="mb-3 block"
        >
          <h3 className="text-xl font-bold leading-tight text-gray-900 transition-colors group-hover:text-primary line-clamp-2">
            {title}
          </h3>
        </a>

        {/* Description */}
        <p className="mb-5 flex-grow text-sm leading-relaxed text-gray-600 line-clamp-2">
          {description}
        </p>

        {/* Details Section */}
        <div className="mb-5 space-y-3 border-y border-gray-100 py-4">
          {/* Location */}
          <div className="flex items-center gap-2.5 text-sm text-gray-700">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100">
              <MapPin className="h-4 w-4 text-gray-600" />
            </div>
            <span className="flex-1 font-medium line-clamp-1">{location}</span>
            {is_remote && (
              <Badge variant="outline" className="border-sky-200 bg-sky-50 text-sky-700">
                Remote
              </Badge>
            )}
          </div>

          {/* Compensation */}
          {(compensation_type || compensation_amount) && (
            <div className="flex items-center gap-2.5 text-sm text-gray-700">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50">
                <DollarSign className="h-4 w-4 text-green-600" />
              </div>
              <span className="font-semibold capitalize text-green-700">
                {compensation_type?.replace('_', ' ')}
                {compensation_amount && ` • ${compensation_amount}`}
              </span>
            </div>
          )}

          {/* Deadline - Only show if valid date */}
          {isValidDate ? (
            <div className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold ${
              isExpired 
                ? 'bg-red-50 text-red-700' 
                : isUrgent 
                  ? 'bg-amber-50 text-amber-700' 
                  : 'bg-gray-50 text-gray-700'
            }`}>
              <Calendar className="h-4 w-4" />
              <span className="flex-1">
                {isExpired ? (
                  'Deadline passed'
                ) : isUrgent ? (
                  <>
                    {daysUntilDeadline} day{daysUntilDeadline! > 1 ? 's' : ''} left!
                    {daysUntilDeadline! <= 3 && (
                      <span className="ml-2 inline-block h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                    )}
                  </>
                ) : (
                  `Closes ${deadlineDate.toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}`
                )}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 rounded-lg bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700">
              <Calendar className="h-4 w-4" />
              <span className="flex-1">{application_deadline}</span>
            </div>
          )}
        </div>

        {/* Footer: Stats + CTA */}
        <div className="flex items-center justify-between gap-4">
          {/* Meta Info */}
          <div className="flex flex-col gap-1 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {formatDistanceToNow(new Date(created_at), { addSuffix: true })}
            </span>
            {views_count !== undefined && (
              <span className="flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5" />
                {views_count.toLocaleString()} views
              </span>
            )}
          </div>

          {/* Apply Button */}
          <a 
            href={application_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group/btn"
          >
            <Button
              size="sm"
              className={`bg-gradient-to-r ${typeConfig.gradient} font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-105`}
            >
              Apply Now
              <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

export default OpportunityCard;
