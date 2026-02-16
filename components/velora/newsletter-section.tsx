"use client"

export default function NewsletterSection() {
  return (
    <section className="px-6 lg:px-12 py-20 lg:py-32">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-accent text-xs tracking-[0.4em] uppercase mb-3">
          Stay Connected
        </p>
        <h2 className="font-serif text-3xl md:text-4xl tracking-[0.05em] text-foreground mb-4">
          Join the Inner Circle
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed mb-10 max-w-md mx-auto">
          Be the first to receive exclusive access to new collections,
          private sales, and editorial features from the world of luxury fashion.
        </p>

        {/* Email form */}
        <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-transparent border-b border-border px-1 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors tracking-wide"
          />
          <button className="px-8 py-3 bg-foreground text-background text-xs tracking-[0.3em] uppercase hover:bg-accent transition-colors duration-300">
            Subscribe
          </button>
        </div>

        <p className="text-muted-foreground/60 text-[10px] tracking-wide mt-6">
          By subscribing, you agree to receive communications from VELORA.
          Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
