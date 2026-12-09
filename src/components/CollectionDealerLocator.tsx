"use client";

import { useState } from "react";
import Link from "next/link";
import DealerCard from "@/src/components/DealerCard";
import { searchDealers, type DealerResult } from "@/src/lib/dealers/search";

const RADIUS_MILES = 60;

export default function CollectionDealerLocator({ collectionName }: { collectionName: string }) {
  const [zip, setZip] = useState("");
  const [results, setResults] = useState<DealerResult[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const outcome = await searchDealers(zip, RADIUS_MILES);
    setLoading(false);

    if (outcome.status === "invalid_zip") {
      setError("Please enter a valid 5-digit zip code.");
      setResults(null);
    } else if (outcome.status === "not_found") {
      setError("Could not find that zip code. Please try again.");
      setResults(null);
    } else {
      setResults(outcome.results);
    }
  }

  return (
    <section className="py-16 bg-fog">
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-charcoal mb-3">Find a Local Dealer</h2>
          <p className="text-slate mb-8">
            Enter your zip code to find an authorized dealer within {RADIUS_MILES} miles where you can try the{" "}
            {collectionName} collection.
          </p>
          <form onSubmit={handleSearch} className="flex gap-3">
            <input
              type="text"
              inputMode="numeric"
              placeholder="Enter your zip code..."
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              maxLength={5}
              aria-label="Zip code"
              className="flex-1 border border-border rounded-full px-6 py-4 text-charcoal placeholder:text-muted bg-white focus:outline-none focus:ring-2 focus:ring-sky-300"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-sky-300 text-white font-semibold px-8 py-4 rounded-full hover:bg-navy-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </form>
          {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
        </div>

        {results !== null && results.length === 0 && (
          <div className="max-w-xl mx-auto mt-10 text-center bg-white rounded-lg border border-border p-8">
            <p className="text-charcoal font-semibold text-lg mb-2">
              We don&apos;t have a dealer within {RADIUS_MILES} miles of you.
            </p>
            <p className="text-slate mb-6">
              Email us and we&apos;ll help you find the best way to get a Dutch Craft mattress.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-sky-300 hover:bg-navy-700 text-white font-semibold px-8 py-3 rounded-full transition-colors"
            >
              Email Us
            </Link>
          </div>
        )}

        {results !== null && results.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {results.map((r) => (
              <DealerCard
                key={`${r.dealer.dealerName}-${r.dealer.locationName ?? r.dealer.zip}`}
                dealer={r.dealer}
                distance={r.distance}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
