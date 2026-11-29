import { CartButton } from "@/components/CartButton";
import { DemoCheckout } from "@/components/DemoCheckout";
import { GiftCard } from "@/components/GiftCard";
import { PlantCard } from "@/components/PlantCard";
import { ReservationDialog } from "@/components/ReservationDialog";
import { StoreUIProvider } from "@/components/StoreUI";
import { WaitlistForm } from "@/components/WaitlistForm";
import { DEMO_PREVIEW_SENTENCE, GIFTS, PLANTS, SHIP_BY_SENTENCE } from "@/lib/catalog";

const NAV = [
  { href: "#gifts", label: "Holiday Gifts" },
  { href: "#plants", label: "Spring Plants" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700";
const primaryLink = `inline-flex items-center justify-center rounded-full bg-amber-700 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800 ${focusRing}`;
const secondaryLink = `inline-flex items-center justify-center rounded-full border border-emerald-800 bg-white px-5 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-50 ${focusRing}`;

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">
      {children}
    </p>
  );
}

function Faq({ q, a }: { q: string; a: React.ReactNode }) {
  return (
    <div className="py-3">
      <dt className="font-semibold">{q}</dt>
      <dd className="mt-1 text-stone-700">{a}</dd>
    </div>
  );
}

export default function Home() {
  return (
    <StoreUIProvider>
      <div className="min-h-screen bg-stone-50 text-stone-900">
        <a
          href="#main"
          className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold ${focusRing}`}
        >
          Skip to content
        </a>

        <div className="bg-stone-900 px-6 py-2 text-center text-xs text-stone-100 sm:text-sm">
          Holiday gifts: {SHIP_BY_SENTENCE} $5.95 flat-rate shipping, free on
          orders of $50 or more.
        </div>
        <div className="border-b border-amber-200 bg-amber-50 px-6 py-2 text-center text-xs text-amber-900 sm:text-sm">
          {DEMO_PREVIEW_SENTENCE}
        </div>

        <header className="sticky top-0 z-30 border-b border-stone-200 bg-stone-50/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
            <a href="#hero" className={`text-base font-bold tracking-tight sm:text-lg ${focusRing}`}>
              Granny O Nursery &amp; Monarch Shop
            </a>
            <CartButton />
          </div>
          <nav aria-label="Main" className="mx-auto max-w-6xl overflow-x-auto px-6 pb-3">
            <ul className="flex items-center gap-1 whitespace-nowrap text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={`rounded-full px-3 py-1.5 font-medium text-stone-700 hover:bg-stone-200 ${focusRing}`}>
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#waitlist" className={`rounded-full bg-emerald-800 px-3 py-1.5 font-semibold text-white hover:bg-emerald-900 ${focusRing}`}>
                  Join the Waitlist
                </a>
              </li>
            </ul>
          </nav>
        </header>

        <main id="main" className="mx-auto max-w-6xl space-y-20 px-6 py-12 sm:py-16">
          {/* Section 1: Hero */}
          <section id="hero" aria-labelledby="hero-title" className="scroll-mt-32 max-w-3xl space-y-5">
            <SectionLabel>Granny O Nursery &amp; Monarch Shop</SectionLabel>
            <h1 id="hero-title" className="text-4xl font-bold tracking-tight sm:text-5xl">
              Give a Monarch gift today. Plant Monarch habitat this spring.
            </h1>
            <p className="text-lg text-stone-700">
              Monarch tees, children&apos;s books, field notebooks and gift
              bundles ship nationwide. Native milkweed and pollinator plants are
              open for Spring 2027 reservations, $0 down, with porch pickup in
              Fort Wayne, Indiana.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#gifts" className={primaryLink}>Shop Monarch gifts</a>
              <a href="#plants" className={secondaryLink}>Reserve spring plants</a>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
              Holiday shipping: {SHIP_BY_SENTENCE} $5.95 flat rate, free on orders
              of $50 or more.
            </div>
            <p className="text-sm text-stone-600">
              Opened December 1, Giving Tuesday. Checkout is in demo preview: no
              real card is charged.
            </p>
          </section>

          {/* Section 2: Holiday Gifts */}
          <section id="gifts" aria-labelledby="gifts-title" className="scroll-mt-32 space-y-6">
            <div className="max-w-3xl space-y-3">
              <SectionLabel>Ships nationwide</SectionLabel>
              <h2 id="gifts-title" className="text-3xl font-bold tracking-tight">Holiday Monarch gifts</h2>
              <p className="text-stone-700">{SHIP_BY_SENTENCE}</p>
            </div>
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              {DEMO_PREVIEW_SENTENCE}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {GIFTS.map((g) => (
                <GiftCard key={g.id} gift={g} />
              ))}
            </div>
            <div className="space-y-3">
              <p className="text-sm text-stone-700">
                $5.95 flat-rate shipping nationwide. Free shipping on orders of
                $50 or more. Unused merchandise can be returned within 30 days.
              </p>
              <a href="#waitlist" className={primaryLink}>Join the waitlist for live shipping</a>
            </div>
          </section>

          {/* Section 3: Spring 2027 Plants */}
          <section id="plants" aria-labelledby="plants-title" className="scroll-mt-32 space-y-6">
            <div className="max-w-3xl space-y-3">
              <SectionLabel>Reserve for spring</SectionLabel>
              <h2 id="plants-title" className="text-3xl font-bold tracking-tight">
                Native milkweed and pollinator plants for Spring 2027
              </h2>
              <p className="text-stone-700">
                Reserve now with $0 down. Porch pickup in Fort Wayne, Indiana,
                Fridays to Sundays, May 8 to June 6, 2027. Live plants are not
                shipped.
              </p>
              <p className="font-medium text-emerald-900">
                Reserve locally grown, pesticide-free Fort Wayne milkweed now for
                fresh May pickup—no shipping stress.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {PLANTS.map((p) => (
                <PlantCard key={p.id} plant={p} />
              ))}
            </div>
            <div className="space-y-3 text-sm text-stone-700">
              <p>Every Fort Wayne pickup has a 30-day healthy-plant replacement guarantee.</p>
              <p>
                Not ready to reserve? Join the waitlist and we&apos;ll email you
                before pickup opens.
              </p>
              <a href="#waitlist" className={secondaryLink}>Join the waitlist</a>
            </div>
          </section>

          {/* Section 4: How it works */}
          <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-32 space-y-6">
            <h2 id="how-title" className="text-3xl font-bold tracking-tight">
              How Reservations &amp; Demo Checkout Work
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold">Reserving spring plants</h3>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-stone-700">
                  <li>Pick your plants and press Reserve.</li>
                  <li>Enter your name and email. No deposit is due today; your Spring 2027 plants are held on the waitlist.</li>
                  <li>In April 2027 we email you a payment link ahead of pickup.</li>
                  <li>When plants are ready, we email the exact pickup address in South Wayne (46807) and your QR confirmation.</li>
                  <li>Pick up on a Friday, Saturday or Sunday between May 8 and June 6, 2027.</li>
                  <li>Change or cancel any time before pickup at no cost.</li>
                </ol>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold">Demo checkout for holiday gifts</h3>
                <ol className="mt-3 list-decimal space-y-2 pl-5 text-stone-700">
                  <li>Add gifts to the demo cart.</li>
                  <li>Go to demo checkout. A banner on every step reads: Demo checkout: no real card is charged.</li>
                  <li>Use the demo card ending in 4242. Do not enter a real card.</li>
                  <li>See a demo confirmation. No order is placed and nothing ships.</li>
                  <li>Join the waitlist to be notified the moment live Holiday Gift shipping opens.</li>
                </ol>
              </div>
            </div>
          </section>

          {/* Section 5: About */}
          <section id="about" aria-labelledby="about-title" className="scroll-mt-32 max-w-3xl space-y-4">
            <h2 id="about-title" className="text-3xl font-bold tracking-tight">About Granny O</h2>
            <p className="text-stone-700">
              Granny O is a plant nursery and Monarch shop in Fort Wayne,
              Indiana. We sell milkweed and other native pollinator plants for
              Monarch butterfly habitat, and Monarch gifts: tees, school
              supplies, children&apos;s books and gift bundles.
            </p>
            <p className="text-stone-700">
              Gifts ship nationwide. Plants are reserved in winter and picked up
              on a South Wayne porch in spring, after Fort Wayne&apos;s last
              frost. Each plant is grown from winter-stratified seed and hardened
              off for Indiana spring. Plants are pesticide-free and come with a
              care card.
            </p>
            <p className="text-stone-700">
              Questions? Use the{" "}
              <a href="#waitlist" className={`font-semibold text-amber-800 underline ${focusRing}`}>
                Waitlist &amp; Questions form
              </a>{" "}
              on this page.
            </p>
          </section>

          {/* Section 6: FAQ & Policies */}
          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-32 space-y-6">
            <h2 id="faq-title" className="text-3xl font-bold tracking-tight">FAQ &amp; Policies</h2>
            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
              <div id="faq-shipping" className="scroll-mt-32">
                <h3 className="text-xl font-semibold">Shipping</h3>
                <dl className="divide-y divide-stone-200">
                  <Faq q="Where do gifts ship?" a="Anywhere in the United States." />
                  <Faq q="What does shipping cost?" a="$5.95 flat rate. Free on orders of $50 or more." />
                  <Faq q="What's the holiday ship-by date?" a={SHIP_BY_SENTENCE} />
                  <Faq q="Can I buy gifts today?" a="Checkout is in demo preview at launch. No real card is charged. Join the waitlist to be notified the moment live Holiday Gift shipping opens." />
                  <Faq q="Do you ship plants?" a="No. Live plants are Fort Wayne pickup only." />
                </dl>
              </div>
              <div id="faq-pickup" className="scroll-mt-32">
                <h3 className="text-xl font-semibold">Pickup</h3>
                <dl className="divide-y divide-stone-200">
                  <Faq q="Where is pickup?" a="Porch pickup in the South Wayne / 46807 neighborhood of Fort Wayne, Indiana. We email the exact address and your QR confirmation when plants are ready." />
                  <Faq q="When is pickup?" a="Fridays to Sundays, May 8 to June 6, 2027, after Fort Wayne's last frost." />
                </dl>
              </div>
              <div id="faq-reservations" className="scroll-mt-32">
                <h3 className="text-xl font-semibold">Reservations</h3>
                <dl className="divide-y divide-stone-200">
                  <Faq q="What does a reservation mean?" a="It holds your Spring 2027 plant allocation on the waitlist." />
                  <Faq q="Do I pay now?" a="No. The deposit is $0. We email a payment link in April 2027, ahead of pickup." />
                  <Faq q="Can I change or cancel?" a="Yes, any time before pickup, at no cost." />
                </dl>
              </div>
              <div id="faq-returns" className="scroll-mt-32">
                <h3 className="text-xl font-semibold">Guarantees and returns</h3>
                <ul className="mt-3 space-y-2 text-stone-700">
                  <li><span className="font-semibold text-stone-900">Plants:</span> 30-day healthy-plant replacement guarantee on Fort Wayne pickups.</li>
                  <li><span className="font-semibold text-stone-900">Gifts:</span> unused merchandise can be returned within 30 days.</li>
                </ul>
              </div>
              <div id="faq-demo" className="scroll-mt-32">
                <h3 className="text-xl font-semibold">Demo checkout</h3>
                <dl className="divide-y divide-stone-200">
                  <Faq q="Is checkout real?" a="Not yet. Checkout opens Dec 1 as a Simulated Demo Checkout. No real card is charged, no order is placed, and nothing ships." />
                  <Faq q="Why is there a demo?" a="So you can try the cart through confirmation now. Join the waitlist to be notified the moment live Holiday Gift shipping opens." />
                </dl>
              </div>
              <div className="space-y-6">
                <div id="faq-contact" className="scroll-mt-32">
                  <h3 className="text-xl font-semibold">Contact</h3>
                  <p className="mt-3 text-stone-700">Use the Waitlist &amp; Questions form on this page.</p>
                </div>
                <div id="faq-privacy" className="scroll-mt-32">
                  <h3 className="text-xl font-semibold">Privacy</h3>
                  <p className="mt-3 text-stone-700">
                    The waitlist and reservation forms collect what you type in:
                    name, email, ZIP code, phone, message, and your plant and
                    update choices. We use it only to send Granny O updates,
                    answer your message, and manage your reservation and pickup.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 7: Waitlist & Questions */}
          <section id="waitlist" aria-labelledby="waitlist-title" className="scroll-mt-32 grid gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <h2 id="waitlist-title" className="text-3xl font-bold tracking-tight">Waitlist &amp; Questions</h2>
              <p className="text-stone-700">
                We&apos;ll email you when live Holiday Gift shipping opens and
                before Spring 2027 pickup.
              </p>
            </div>
            <WaitlistForm />
          </section>
        </main>

        <footer className="border-t border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl space-y-3 px-6 py-8 text-sm text-stone-700">
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-2 gap-y-1">
                <li className="font-semibold text-stone-900">Granny O Nursery &amp; Monarch Shop</li>
                <li aria-hidden="true">·</li>
                <li>Fort Wayne, Indiana</li>
                <li aria-hidden="true">·</li>
                <li>Questions: <a href="#waitlist" className={`underline ${focusRing}`}>Waitlist &amp; Questions form</a></li>
                <li aria-hidden="true">·</li>
                <li><a href="#faq-shipping" className={`underline ${focusRing}`}>Shipping</a></li>
                <li aria-hidden="true">·</li>
                <li><a href="#faq-pickup" className={`underline ${focusRing}`}>Pickup</a></li>
                <li aria-hidden="true">·</li>
                <li><a href="#faq-reservations" className={`underline ${focusRing}`}>Reservations</a></li>
                <li aria-hidden="true">·</li>
                <li><a href="#faq-returns" className={`underline ${focusRing}`}>Returns</a></li>
                <li aria-hidden="true">·</li>
                <li><a href="#faq-privacy" className={`underline ${focusRing}`}>Privacy</a></li>
              </ul>
            </nav>
            <p className="text-stone-600">Checkout on this site is a demo preview. No real card is charged.</p>
          </div>
        </footer>

        <ReservationDialog />
        <DemoCheckout />
      </div>
    </StoreUIProvider>
  );
}
