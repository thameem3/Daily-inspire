"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 shadow-inner mt-10">
      <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
        
        {/* Brand / About */}
        <div>
          <h2 className="text-lg font-bold text-gray-800">Daily Inspire ✨</h2>
          <p className="mt-2 text-sm text-gray-600">
            Find your daily dose of inspiration. Save, share, and grow with positivity.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-semibold text-gray-800">Quick Links</h3>
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-blue-600 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-blue-600 transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600 transition">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div>
          <h3 className="text-md font-semibold text-gray-800">Connect</h3>
          <ul className="mt-2 space-y-2 text-sm">
            <li>Email: support@dailyinspire.com</li>
            <li>
              <div className="flex justify-center md:justify-start gap-4 mt-2">
                <Link href="#" className="hover:text-blue-600">Twitter</Link>
                <Link href="#" className="hover:text-blue-600">LinkedIn</Link>
                <Link href="#" className="hover:text-blue-600">Instagram</Link>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 py-3 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Daily Inspire. All rights reserved.
      </div>
    </footer>
  );
}
