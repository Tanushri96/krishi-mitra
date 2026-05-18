import Link from 'next/link'
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-agricultural-green-50 border-t mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-agricultural flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gradient">KrishiMitra</h3>
                <p className="text-sm text-gray-600">Farmer Advisory Copilot</p>
              </div>
            </div>
            <p className="text-gray-600 mb-6">
              AI-powered agricultural assistance for modern farmers. 
              Empowering farmers with technology for better yields and profits.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                <Facebook className="w-5 h-5 text-gray-600" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                <Twitter className="w-5 h-5 text-gray-600" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                <Instagram className="w-5 h-5 text-gray-600" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                <Youtube className="w-5 h-5 text-gray-600" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <div className="space-y-3">
              <Link href="/" className="block text-gray-600 hover:text-agricultural-green-600">
                Home
              </Link>
              <Link href="/chat" className="block text-gray-600 hover:text-agricultural-green-600">
                AI Chat Assistant
              </Link>
              <Link href="/weather" className="block text-gray-600 hover:text-agricultural-green-600">
                Weather Intelligence
              </Link>
              <Link href="/market" className="block text-gray-600 hover:text-agricultural-green-600">
                Market Prices
              </Link>
              <Link href="/disease" className="block text-gray-600 hover:text-agricultural-green-600">
                Crop Doctor
              </Link>
              <Link href="/calendar" className="block text-gray-600 hover:text-agricultural-green-600">
                Farming Calendar
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Resources</h4>
            <div className="space-y-3">
              <Link href="/blog" className="block text-gray-600 hover:text-agricultural-green-600">
                Farming Blog
              </Link>
              <Link href="/guides" className="block text-gray-600 hover:text-agricultural-green-600">
                Farming Guides
              </Link>
              <Link href="/videos" className="block text-gray-600 hover:text-agricultural-green-600">
                Video Tutorials
              </Link>
              <Link href="/faq" className="block text-gray-600 hover:text-agricultural-green-600">
                FAQ
              </Link>
              <Link href="/support" className="block text-gray-600 hover:text-agricultural-green-600">
                Support
              </Link>
              <Link href="/contact" className="block text-gray-600 hover:text-agricultural-green-600">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-agricultural-green-100 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-agricultural-green-600" />
                </div>
                <div>
                  <div className="font-medium">Email</div>
                  <div className="text-sm text-gray-600">support@krishimitra.com</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-agricultural-sky-100 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-agricultural-sky-600" />
                </div>
                <div>
                  <div className="font-medium">Phone</div>
                  <div className="text-sm text-gray-600">1800-123-4567</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-agricultural-earth-100 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-agricultural-earth-600" />
                </div>
                <div>
                  <div className="font-medium">Address</div>
                  <div className="text-sm text-gray-600">Bangalore, Karnataka, India</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-600 text-sm">
              © 2024 KrishiMitra. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-gray-600">
              <Link href="/privacy" className="hover:text-agricultural-green-600">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-agricultural-green-600">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-agricultural-green-600">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}