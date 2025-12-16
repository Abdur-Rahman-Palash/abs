import Link from 'next/link';

export default function Header() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-800">
            BookMeUp
          </Link>
          <div className="space-x-4">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
              Home
            </Link>
            <Link href="/booking" className="text-blue-600 hover:text-blue-800 font-medium">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
