import { Truck, RotateCcw, Shield, Gift } from "lucide-react"

const promises = [
  {
    icon: Truck,
    title: "Complimentary Shipping",
    description: "On all orders over $500",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return policy",
  },
  {
    icon: Shield,
    title: "Authenticity Guaranteed",
    description: "Every piece verified",
  },
  {
    icon: Gift,
    title: "Luxury Packaging",
    description: "Signature gift wrapping",
  },
]

export default function PromiseBar() {
  return (
    <section className="px-6 lg:px-12 py-12 lg:py-16 border-y border-border/50">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {promises.map((promise) => (
          <div key={promise.title} className="flex flex-col items-center text-center gap-3">
            <promise.icon
              size={22}
              strokeWidth={1}
              className="text-accent"
            />
            <div>
              <h3 className="text-foreground text-xs tracking-[0.15em] uppercase mb-1">
                {promise.title}
              </h3>
              <p className="text-muted-foreground text-xs">
                {promise.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
