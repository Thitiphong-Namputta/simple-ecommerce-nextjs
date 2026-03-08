import { Headphones, ShieldCheck, Truck } from "lucide-react"

const SERVICES = [
  {
    icon: Truck,
    title: "FREE AND FAST DELIVERY",
    subtitle: "Free delivery for all orders over $140",
  },
  {
    icon: Headphones,
    title: "24/7 CUSTOMER SERVICE",
    subtitle: "Friendly 24/7 customer support",
  },
  {
    icon: ShieldCheck,
    title: "MONEY BACK GUARANTEE",
    subtitle: "We return money within 30 days",
  },
]

export default function ServicesRow() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-10 border-t border-gray-100">
      {SERVICES.map((service) => {
        const Icon = service.icon
        return (
          <div key={service.title} className="flex flex-col items-center text-center gap-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center">
                <Icon className="h-5 w-5 text-white" />
              </div>
            </div>
            <div>
              <p className="font-bold text-sm">{service.title}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{service.subtitle}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
