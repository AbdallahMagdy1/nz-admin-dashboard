'use client';

import LoadingSpinner from '../presentation/components/ui/Loading-spinner-v1';

export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center min-h-screen bg-white dark:bg-neutral-900 z-50">
      <LoadingSpinner size="large" text="Loading Dashboard..." />
    </div>
  );
}
