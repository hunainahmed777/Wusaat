import Link from "next/link";

async function getListings() {
  try {
    const res = await fetch("http://127.0.0.1:8000/listings", { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function getCategories() {
  try {
    const res = await fetch("http://127.0.0.1:8000/categories", { cache: "no-store" });
    if (!res.ok) return ["All"];
    return res.json();
  } catch {
    return ["All"];
  }
}

const dotColors = ["bg-blue-200", "bg-green-200", "bg-purple-200", "bg-pink-200", "bg-yellow-200"];

function IconFlame() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2c1 3-2 4-2 7a4 4 0 108 0c0-1-1-2-1-2 1 4-1 5-2 5-2 0-2-2-1-3-2 1-3 3-3 5a4 4 0 004 4 6 6 0 006-6c0-5-4-6-4-10-1 2-2 3-2 5-1-2-1-4 0-5-2 0-2 2-3 1z" />
    </svg>
  );
}

function IconStar() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15 9 22 9.3 17 14 18.5 21 12 17.3 5.5 21 7 14 2 9.3 9 9" />
    </svg>
  );
}

export default async function Home() {
  const listings = await getListings();
  const categories: string[] = await getCategories();
  const backendOffline = listings.length === 0;

  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <header className="flex items-center gap-3 px-4 py-3 flex-wrap max-w-6xl mx-auto">
        <span className="font-semibold text-base text-gray-900 flex-shrink-0">Marketplace</span>
        <input
          type="text"
          placeholder="Search products, sellers, categories"
          className="flex-1 min-w-[180px] h-9 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
        />
        <Link
          href="/sell"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-gray-900 px-4 text-sm font-medium text-white flex-shrink-0 transition-colors hover:bg-gray-700"
        >
          Sell here
        </Link>
      </header>

      {backendOffline && (
        <div className="max-w-6xl mx-auto mx-4 mt-2 mb-2 bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm rounded-lg px-4 py-2">
          Can&apos;t reach the backend at http://127.0.0.1:8000 — start it with{" "}
          <code className="bg-yellow-100 px-1 rounded">uvicorn main:app --reload</code> in the wusaat-backend folder.
        </div>
      )}

      <div className="flex gap-2 px-4 pt-2 pb-4 max-w-6xl mx-auto overflow-x-auto">
        {categories.map((cat, i) => (
          <span
            key={cat}
            className={`whitespace-nowrap text-sm px-3.5 py-1.5 rounded-full flex-shrink-0 ${
              i === 0 ? "bg-gray-900 text-white" : "border border-gray-300 text-gray-500"
            }`}
          >
            {cat}
          </span>
        ))}
      </div>

      <section className="px-4 pb-6 max-w-6xl mx-auto">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Trending this week</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {listings.map((item: any, i: number) => (
            <div key={item.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="h-[90px] bg-gray-50 flex items-center justify-center text-gray-400">
                <IconFlame />
              </div>
              <div className="p-3">
                <p className="font-medium text-sm text-gray-900 mb-1.5 leading-snug">{item.title}</p>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <div className={`w-4 h-4 rounded-full ${dotColors[i % dotColors.length]} flex-shrink-0`} />
                  <span className="text-xs text-gray-500">{item.seller}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm text-gray-900">Rs {item.price_pkr}</span>
                  <span className="text-[11px] text-gray-400 flex items-center gap-0.5">
                    <IconStar /> {item.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-4 mb-6 max-w-6xl md:mx-auto rounded-xl border border-gray-200 bg-white p-5 text-center">
        <p className="font-medium text-gray-900 mb-1">Have something to sell?</p>
        <p className="text-sm text-gray-500 mb-3">List your AI tool, guide, or template in under 5 minutes.</p>
        <Link
          href="/sell"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-gray-900 px-5 text-sm font-medium text-white transition-colors hover:bg-gray-700"
        >
          Start selling
        </Link>
      </section>
    </main>
  );
}