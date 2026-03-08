import Link from "next/link"
import { Send, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-auto">
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Col 1: Brand + Subscribe */}
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="font-bold text-xl italic">Exclusive</Link>
            <p className="font-semibold text-base mt-4">Subscribe</p>
            <p className="text-sm text-white/70">Get 10% off your first order</p>
            <div className="flex border border-white/40 rounded overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-3 py-2.5 text-sm placeholder-white/40 outline-none min-w-0"
              />
              <button
                type="submit"
                title="Subscribe"
                className="px-3 hover:bg-white/10 transition-colors shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Col 2: Support */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base">Support</h4>
            <div className="space-y-2 text-sm text-white/70">
              <p>111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.</p>
              <p>exclusive@gmail.com</p>
              <p>+88015-88888-9999</p>
            </div>
          </div>

          {/* Col 3: Account */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base">Account</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/account" className="hover:text-white transition-colors">My Account</Link></li>
              <li><Link href="/login" className="hover:text-white transition-colors">Login / Register</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Cart</Link></li>
              <li><Link href="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Shop</Link></li>
            </ul>
          </div>

          {/* Col 4: Quick Link */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base">Quick Link</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms Of Use</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 5: Download App */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base">Download App</h4>
            <p className="text-xs text-white/50">Save $3 with App New User Only</p>

            {/* QR + App badges */}
            <div className="flex items-center gap-3">
              {/* QR code placeholder */}
              <div className="w-16 h-16 bg-white rounded flex items-center justify-center shrink-0">
                <svg viewBox="0 0 100 100" className="w-14 h-14" fill="black">
                  <rect x="10" y="10" width="30" height="30" rx="2"/>
                  <rect x="60" y="10" width="30" height="30" rx="2"/>
                  <rect x="10" y="60" width="30" height="30" rx="2"/>
                  <rect x="15" y="15" width="20" height="20" fill="white"/>
                  <rect x="65" y="15" width="20" height="20" fill="white"/>
                  <rect x="15" y="65" width="20" height="20" fill="white"/>
                  <rect x="60" y="60" width="10" height="10"/>
                  <rect x="75" y="60" width="15" height="10"/>
                  <rect x="60" y="75" width="15" height="15"/>
                  <rect x="80" y="75" width="10" height="10"/>
                </svg>
              </div>
              <div className="flex flex-col gap-2">
                <Link href="#" className="bg-black border border-white/30 hover:bg-white/10 transition-colors rounded px-3 py-1.5 text-xs flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M3.18 23.76c.37.2.8.2 1.17 0l10.72-6.2-2.34-2.34L3.18 23.76zM.5 1.7C.19 2.06 0 2.58 0 3.25v17.5c0 .67.19 1.19.5 1.55l.08.08 9.8-9.8v-.22L.58 1.62.5 1.7zM19.27 9.9l-2.78-1.6-2.6 2.6 2.6 2.6 2.8-1.62c.8-.46.8-1.22 0-1.98zM4.35.24L15.07 6.44l-2.34 2.34L3.18.24C3.55.04 3.98.04 4.35.24z"/></svg>
                  Google Play
                </Link>
                <Link href="#" className="bg-black border border-white/30 hover:bg-white/10 transition-colors rounded px-3 py-1.5 text-xs flex items-center gap-2">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  App Store
                </Link>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-4 pt-1">
              <Link href="#" aria-label="Facebook" className="hover:text-white/60 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Twitter" className="hover:text-white/60 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Instagram" className="hover:text-white/60 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="hover:text-white/60 transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4">
        <p className="text-center text-sm text-white/40">
          © Copyright Rimel 2022. All right reserved
        </p>
      </div>
    </footer>
  )
}
