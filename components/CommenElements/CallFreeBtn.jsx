import Link from 'next/link';
import { PhoneCall } from 'lucide-react';
import { SITE } from '@/data/portfolio';

const CallFreeBtn = ({ className = '', label = 'Book a Free Call' }) => {
  return (
    <Link
      href={SITE.phoneHref}
      className={`keycap-btn inline-flex items-center justify-center gap-2 text-sm sm:text-[15px] font-medium py-3 px-6 rounded-full text-center whitespace-nowrap ${className}`}
    >
      <PhoneCall className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
};

export default CallFreeBtn;
