import Link from "next/link"
import { Phone, Mail } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-10 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-800">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Contact</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
        {/* Left: Contact info */}
        <div className="border border-gray-200 rounded-lg p-8 flex flex-col gap-8">
          {/* Call To Us */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#DB4444] flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-base">Call To Us</h3>
            </div>
            <p className="text-sm text-gray-600 mb-2">We are available 24/7, 7 days a week.</p>
            <p className="text-sm text-gray-600">Phone: +8801611112222</p>
          </div>

          <div className="border-t border-gray-200" />

          {/* Write To US */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#DB4444] flex items-center justify-center">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-base">Write To US</h3>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="text-sm text-gray-600 mb-1">Emails: customer@exclusive.com</p>
            <p className="text-sm text-gray-600">Emails: support@exclusive.com</p>
          </div>
        </div>

        {/* Right: Contact form */}
        <div className="lg:col-span-2 border border-gray-200 rounded-lg p-8">
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Your Name *"
                className="w-full px-4 py-3 bg-gray-50 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444] placeholder-gray-400"
              />
              <input
                type="email"
                placeholder="Your Email *"
                className="w-full px-4 py-3 bg-gray-50 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444] placeholder-gray-400"
              />
              <input
                type="tel"
                placeholder="Your Phone *"
                className="w-full px-4 py-3 bg-gray-50 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444] placeholder-gray-400"
              />
            </div>
            <textarea
              rows={8}
              placeholder="Your Message"
              className="w-full px-4 py-3 bg-gray-50 rounded text-sm outline-none focus:bg-white focus:ring-1 focus:ring-[#DB4444] placeholder-gray-400 resize-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-[#DB4444] hover:bg-red-600 text-white px-10 py-4 rounded text-sm font-medium transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
