import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-[#FBFBFA] dark:bg-slate-900 text-[#19183B] dark:text-white">
      <h1 className="text-6xl font-extrabold text-[#00A9FF] mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-[#00A9FF] text-white font-semibold rounded-xl hover:bg-[#0088DD] transition-all"
      >
        Return to Home
      </Link>
    </div>
  );
}
