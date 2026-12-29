import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarClock, MapPin } from 'lucide-react';

export interface FeaturedOpportunity {
  id: string;
  title: string;
  type: string;
  organization_name: string;
  organization_logo?: string;
  location: string;
  description: string;
  application_deadline: string;
  application_url: string;
  is_featured?: boolean;
}

export const parseDeadline = (d: string) => {
  const date = new Date(d);
  return isNaN(date.getTime()) ? null : date;
};

export const pickFeatured = (list: FeaturedOpportunity[]) => {
  const now = Date.now();
  const featured = list.filter((o) => o.is_featured);
  const upcoming = featured
    .map((o) => ({ o, d: parseDeadline(o.application_deadline) }))
    .filter((x) => x.d && x.d.getTime() > now)
    .sort((a, b) => a.d!.getTime() - b.d!.getTime());
  return upcoming[0]?.o || featured[0] || null;
};

const DeadlineBadge = ({ deadline }: { deadline: string }) => {
  const date = parseDeadline(deadline);
  const days = date ? Math.ceil((date.getTime() - Date.now()) / 86400000) : null;
  return (
    <div data-testid="featured-slide-deadline" className="inline-flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md px-4 py-3">
      <CalendarClock className="h-5 w-5 text-amber-400 shrink-0" />
      <div className="leading-tight">
        <p className="text-[11px] uppercase tracking-wider text-white/60 font-semibold">Mwisho wa kutuma · Deadline</p>
        <p className="font-semibold text-white">
          {date ? date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : deadline}
          {days !== null && days > 0 && (
            <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-bold ${days <= 14 ? 'bg-red-500 text-white' : 'bg-amber-400 text-slate-950'}`}>
              {days} days left
            </span>
          )}
        </p>
      </div>
    </div>
  );
};

const FeaturedSlideContent = ({ opp }: { opp: FeaturedOpportunity }) => (
  <div data-testid="featured-slide-content">
    <p className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-950">
      Fursa Maalum · Featured
    </p>
    <div className="mt-5 flex items-center gap-3">
      {opp.organization_logo && (
        <img src={opp.organization_logo} alt="" className="h-10 w-10 rounded-xl object-cover ring-2 ring-white/30" />
      )}
      <p className="text-sm sm:text-base font-semibold text-white/85">{opp.organization_name}</p>
    </div>
    <h1 data-testid="featured-slide-title" className="mt-3 !text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-tight drop-shadow-lg">
      {opp.title}
    </h1>
    <p className="mt-3 text-sm sm:text-base !text-white/80 max-w-xl line-clamp-2">{opp.description}</p>
    <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/70">
      <MapPin className="h-4 w-4" /> {opp.location}
    </p>
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <DeadlineBadge deadline={opp.application_deadline} />
    </div>
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <a
        data-testid="featured-slide-apply-btn"
        href={opp.application_url}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
      >
        Omba Sasa · Apply
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
      <Link
        data-testid="featured-slide-details-link"
        to={`/opportunities/${opp.id}`}
        className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
      >
        Maelezo zaidi
      </Link>
    </div>
  </div>
);

export default FeaturedSlideContent;
