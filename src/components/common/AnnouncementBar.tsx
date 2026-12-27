import React, { useState } from 'react';
import { useBrand } from '../../context/BrandContext';

export const AnnouncementBar: React.FC = () => {
  const { settings } = useBrand();
  const [isDismissed, setIsDismissed] = useState(false);

  if (!settings.announcementActive || !settings.announcementText || isDismissed) {
    return null;
  }

  return (
    <aside 
      aria-label="Announcement"
      className="bg-[#004D3A] text-[#F7F4EE] px-4 py-2 text-xs uppercase tracking-widest text-center flex items-center justify-between transition-colors border-b border-[#C8A35B33]"
    >
      <div className="flex-1 text-center font-medium">
        <span>{settings.announcementText}</span>
      </div>
      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        className="text-[#C8A35B] hover:text-white ml-2 p-1 text-sm leading-none transition-colors"
        aria-label="Dismiss announcement banner"
      >
        ×
      </button>
    </aside>
  );
};
