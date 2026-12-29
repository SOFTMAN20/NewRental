import React from 'react';
import { BadgeCheck } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Props {
  isCommunity?: boolean;
  name?: string | null;
  createdAt: string;
}

const timeAgo = (d: string) => {
  const date = new Date(d);
  if (isNaN(date.getTime()) || date.getTime() > Date.now()) return null;
  return formatDistanceToNow(date, { addSuffix: true });
};

const PostedBy = ({ isCommunity, name, createdAt }: Props) => {
  const label = isCommunity ? name || 'Community member' : 'Wanachuo team';
  const ago = timeAgo(createdAt);
  return (
    <div data-testid="opportunity-posted-by" className="mb-3 flex items-center gap-2 text-xs text-gray-500">
      {isCommunity ? (
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-[10px] font-bold text-white">
          {label.charAt(0).toUpperCase()}
        </span>
      ) : (
        <BadgeCheck className="h-4 w-4 text-blue-600" />
      )}
      <span>
        Posted by <span className="font-semibold text-gray-700">{label}</span>
        {ago && <span> · {ago}</span>}
      </span>
    </div>
  );
};

export default PostedBy;
