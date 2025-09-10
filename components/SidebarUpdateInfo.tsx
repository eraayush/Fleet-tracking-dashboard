import React from 'react';

// SidebarUpdateInfo only updates when its props change, preventing unnecessary re-renders of the whole sidebar.
function SidebarUpdateInfo({ lastUpdatedAgo, nextUpdateIn }: { lastUpdatedAgo: string; nextUpdateIn: string }) {
  return (
    <div className="text-center text-xs text-gray-500">
      <p>Updated {lastUpdatedAgo} ago • Next update in {nextUpdateIn}</p>
    </div>
  );
}

export default React.memo(SidebarUpdateInfo);