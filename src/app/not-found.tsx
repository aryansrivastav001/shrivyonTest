import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <div className="space-y-4 max-w-md">
        <h1 className="text-6xl font-extrabold tracking-tight text-blue-600 dark:text-blue-500">
          404
        </h1>
        <h2 className="text-2xl font-bold tracking-tight">Page Not Found</h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been removed, renamed, or did not exist in the first place.
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
}
