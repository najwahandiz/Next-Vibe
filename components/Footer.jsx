import Link from "next/link"
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube
} from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Home<span className="text-orange-500">Vibe</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            Professional home services including cleaning, plumbing, and
            electrical work. Reliable experts you can trust.
          </p>

          {/* Socials */}
          <div className="flex gap-4 mt-6">
            <a className="footer-social cursor-pointer hover:color-orange-500 "><Facebook /></a>
            <a className="footer-social cursor-pointer hover:color-orange-500"><Instagram /></a>
            <a className="footer-social cursor-pointer hover:color-orange-500"><Linkedin /></a>
            <a className="footer-social cursor-pointer hover:color-orange-500"><Youtube /></a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Our Services</h3>
          <ul className="space-y-3">
            <li><Link href="/services" className="hover:text-orange-500">Cleaning Services</Link></li>
            <li><Link href="/services" className="hover:text-orange-500">Electrical Services</Link></li>
            <li><Link href="/services" className="hover:text-orange-500">Plumbing Services</Link></li>
            <li><Link href="/services" className="hover:text-orange-500">Home Maintenance</Link></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link href="/" className="hover:text-orange-500 cursor-pointer">Home</Link></li>
            <li><Link href="/about" className="hover:text-orange-500 cursor-pointer">About Us</Link></li>
            <li><Link href="/services" className="hover:text-orange-500 cursor-pointer">Services</Link></li>
            <li><Link href="/contact" className="hover:text-orange-500 cursor-pointer">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Phone className="text-orange-500" />
              <a href="tel:+212600000000">+212 6 00 00 00 00</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-orange-500" />
              <a href="mailto:support@homevibe.com">support@homevibe.com</a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="text-orange-500" />
              <span>Casablanca, Morocco</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} HomeVibe. All rights reserved.
      </div>

    </footer>
  )
}
