"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const categories = ["AI tools", "Templates", "Ebooks", "Courses", "SaaS"];

export default function SellPage() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsUploading(true);

    const formData = new FormData(event.currentTarget);
    formData.append("seller", "Hunain Ahmed");

    try {
      const response = await fetch("http://127.0.0.1:8000/listings", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let message = `Upload failed with status ${response.status}.`;
        try {
          const data = await response.json();
          if (typeof data?.detail === "string") {
            message = data.detail;
          } else if (Array.isArray(data?.detail)) {
            message = data.detail.map((item: { msg?: string }) => item.msg).filter(Boolean).join(" ");
          }
        } catch {
          // Keep the fallback message when the server does not return JSON.
        }
        throw new Error(message);
      }

      router.push("/");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-500">Marketplace</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">Start selling</h1>
          <p className="mt-2 text-sm text-gray-500">List a digital product and upload the actual file buyers will receive.</p>
        </div>

        <section className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-900">
                Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                required
                className="mt-2 h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
                placeholder="e.g. AI Resume Builder"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-900">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={5}
                className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
                placeholder="Explain what buyers get, how it helps, and what makes it useful."
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-900">
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  defaultValue=""
                  className="mt-2 h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 focus:border-gray-400 focus:outline-none"
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="price_pkr" className="block text-sm font-medium text-gray-900">
                  Price in PKR
                </label>
                <input
                  id="price_pkr"
                  name="price_pkr"
                  type="number"
                  min="0"
                  step="1"
                  required
                  className="mt-2 h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
                  placeholder="500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="product_file" className="block text-sm font-medium text-gray-900">
                Product file
              </label>
              <input
                id="file"
                name="file"
                type="file"
                required
                accept=".pdf,.zip"
                className="mt-2 block w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 file:mr-4 file:rounded-md file:border-0 file:bg-gray-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-gray-700"
              />
              <p className="mt-2 text-xs text-gray-500">Upload the final PDF or ZIP buyers should receive after checkout.</p>
            </div>

            {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

            <div className="flex items-center justify-between gap-3 pt-2">
              <p className="text-sm text-gray-500">Seller name is preset for now.</p>
              <button
                type="submit"
                disabled={isUploading}
                className="inline-flex h-11 items-center justify-center rounded-lg bg-gray-900 px-5 text-sm font-medium text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isUploading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Uploading...
                  </span>
                ) : (
                  "Publish listing"
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}