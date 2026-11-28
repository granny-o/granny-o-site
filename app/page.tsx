export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 px-6 py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">
            Granny O Nursery &amp; Monarch Shop
          </p>
          <h1 className="text-4xl font-bold tracking-tight">
            Restore Monarch Habitat &amp; Gift Pollinator Joy
          </h1>
          <p className="text-lg text-stone-700">
            Milkweed and native pollinator plants for rewilding and Monarch
            butterfly habitat restoration, alongside Monarch-themed clothing,
            school supplies, and {"children's"} books.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-2">
            <h2 className="text-xl font-semibold">
              Holiday Monarch Gifts — Ships Nationwide Now
            </h2>
            <p className="text-sm text-stone-600">
              Monarch butterfly-themed apparel, {"children's"} books, school
              supplies, and conservation gift bundles ready for holiday gifting.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-2">
            <h2 className="text-xl font-semibold">
              Native Pollinator Plants — Spring 2027 Pre-Order
            </h2>
            <p className="text-sm text-stone-600">
              Milkweed and native perennials reserved now for Spring 2027
              waitlist and local pickup in Fort Wayne, Indiana.
            </p>
          </div>
        </section>

        <footer className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
          Baseline storefront scaffold — full catalog, Spring 2027 local pickup
          waitlist, and simulated demo checkout launching December 2026.
        </footer>
      </div>
    </main>
  );
}
