import Link from 'next/link';
 
export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-pink-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-6xl font-extrabold text-gray-900 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-8">Page Not Found</h2>
      <p className="text-lg text-gray-600 mb-10 text-center max-w-md">Oops! The page you are looking for does not exist or has been moved. Don't worry, you can easily go back to a safe place.</p>
      <Link href="/">
        <a className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105">
          Go to Home Page
        </a>
      </Link>
    </div>
  );
}
