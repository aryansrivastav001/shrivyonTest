'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <div className="space-y-4 max-w-md">
        <h1 className="text-6xl font-extrabold tracking-tight text-red-600 dark:text-red-500">
          Oops!
        </h1>
        <h2 className="text-2xl font-bold tracking-tight">Something went wrong</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          An unexpected error has occurred. Don&apos;t worry, your app didn&apos;t crash entirely. You can try reloading or go back to home.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-red-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          >
            Try again
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm font-medium shadow-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
}
