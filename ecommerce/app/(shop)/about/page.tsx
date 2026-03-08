import Link from "next/link"
import { Store, DollarSign, ShoppingBag, Banknote, Twitter, Instagram, Linkedin } from "lucide-react"
import ServicesRow from "@/components/home/ServicesRow"

const STATS = [
  { icon: Store, value: "10.5k", label: "Sellers active our site", highlight: false },
  { icon: DollarSign, value: "33k", label: "Monthly Product Sale", highlight: true },
  { icon: ShoppingBag, value: "45.5k", label: "Customer active in our site", highlight: false },
  { icon: Banknote, value: "25k", label: "Annual gross sale in our site", highlight: false },
]

const TEAM = [
  { name: "Tom Cruise", role: "Founder & Chairman" },
  { name: "Emma Watson", role: "Managing Director" },
  { name: "Will Smith", role: "Product Designer" },
]

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-10 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-800">Home</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">About</span>
      </nav>

      {/* Our Story */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h1 className="text-4xl font-bold mb-6">Our Story</h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Launced in 2015, Exclusive is South Asia&apos;s premier online shopping markerplace with
            an active presense in Bangladesh. Supported by wide range of tailored marketing, data
            and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3
            millions customers across the region.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive
            offers a diverse assortment in categories ranging from consumer.
          </p>
        </div>
        <div className="bg-[#f5e6d8] rounded-lg overflow-hidden h-80 flex items-center justify-center">
          <div className="text-6xl">🛍️</div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
        {STATS.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className={`border rounded-lg p-8 flex flex-col items-center text-center gap-3 transition-colors ${
                stat.highlight
                  ? "bg-[#DB4444] text-white border-[#DB4444]"
                  : "border-gray-300 hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] group"
              }`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.highlight ? "bg-white/20" : "bg-gray-100 group-hover:bg-white/20"}`}>
                <Icon className="w-7 h-7" />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm">{stat.label}</p>
            </div>
          )
        })}
      </section>

      {/* Team */}
      <section className="mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {TEAM.map((member) => (
            <div key={member.name} className="text-center">
              <div className="bg-[#f5e6d8] rounded-lg h-64 flex items-center justify-center mb-4">
                <div className="text-6xl">👤</div>
              </div>
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <p className="text-gray-500 text-sm mb-3">{member.role}</p>
              <div className="flex items-center justify-center gap-3">
                <Twitter className="w-4 h-4 text-gray-600 hover:text-[#DB4444] cursor-pointer" />
                <Instagram className="w-4 h-4 text-gray-600 hover:text-[#DB4444] cursor-pointer" />
                <Linkedin className="w-4 h-4 text-gray-600 hover:text-[#DB4444] cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
        {/* Carousel dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`rounded-full transition-all ${i === 2 ? "w-4 h-4 bg-[#DB4444] border-2 border-[#DB4444]" : "w-3 h-3 bg-gray-300"}`}
            />
          ))}
        </div>
      </section>

      {/* Services */}
      <ServicesRow />
    </div>
  )
}
