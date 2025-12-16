import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">📅</span>
              <span className="text-white font-bold text-xl">BookMeUp</span>
            </div>
            <p className="text-gray-400">
              Making appointment scheduling simple and efficient for everyone.
            </p>
            <div className="flex space-x-4">
              <a href="#facebook" className="hover:text-blue-400 transition">Facebook</a>
              <a href="#twitter" className="hover:text-blue-400 transition">Twitter</a>
              <a href="#linkedin" className="hover:text-blue-400 transition">LinkedIn</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-blue-400 transition">
                  Book Now
                </Link>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-400 transition">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#consultation" className="hover:text-blue-400 transition">
                  Consultation
                </a>
              </li>
              <li>
                <a href="#checkup" className="hover:text-blue-400 transition">
                  Checkup
                </a>
              </li>
              <li>
                <a href="#followup" className="hover:text-blue-400 transition">
                  Follow-up
                </a>
              </li>
              <li>
                <a href="#urgent" className="hover:text-blue-400 transition">
                  Urgent Care
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <span>📧</span>
                <a href="mailto:info@bookmep.com" className="hover:text-blue-400 transition">
                  info@bookmep.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <span>📞</span>
                <a href="tel:+1234567890" className="hover:text-blue-400 transition">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <span>📍</span>
                <span>123 Main St, Your City</span>
              </li>
              <li className="text-sm mt-4">
                Hours: Mon-Fri 9AM-5PM
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} BookMeUp. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="#privacy" className="hover:text-blue-400 transition">
                Privacy Policy
              </Link>
              <Link href="#terms" className="hover:text-blue-400 transition">
                Terms of Service
              </Link>
              <Link href="#cookies" className="hover:text-blue-400 transition">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
