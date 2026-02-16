export default function Footer() {
  const footerLinks = {
    Shop: ["New Arrivals", "Designers", "Women", "Men", "Accessories", "Sale"],
    "Customer Care": ["Contact Us", "Shipping", "Returns", "Size Guide", "FAQs"],
    "About VELORA": ["Our Story", "Sustainability", "Careers", "Press"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  }

  return (
    <footer className="bg-foreground text-background">
      {/* Main footer */}
      <div className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Top row: Logo */}
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-24 mb-16">
            <div className="lg:max-w-xs">
              <h2 className="font-serif text-3xl tracking-[0.15em] mb-4">
                {"V\u00C9LORA"}
              </h2>
              <p className="text-background/40 text-sm leading-relaxed">
                The definitive destination for luxury fashion. Curating the
                world&apos;s finest designers since 2020.
              </p>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h3 className="text-background/60 text-[10px] tracking-[0.3em] uppercase mb-5">
                    {category}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="text-background/40 text-sm hover:text-accent transition-colors duration-300"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Separator */}
          <div className="h-px bg-background/10 mb-8" />

          {/* Bottom row */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/30 text-xs tracking-wide">
              &copy; 2026 VELORA. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {["Instagram", "Pinterest", "Twitter", "LinkedIn"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-background/30 text-xs hover:text-accent transition-colors duration-300 tracking-wide"
                  >
                    {social}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
