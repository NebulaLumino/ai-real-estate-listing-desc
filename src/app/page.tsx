"use client";

import { useState } from "react";

const ACCENT = "rose";

export default function RealEstateListingPage() {
  const [form, setForm] = useState({
    propertyType: "",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    price: "",
    location: "",
    keyFeatures: "",
    targetBuyer: "",
  });
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${ACCENT}-500/10 border border-${ACCENT}-500/30 mb-4`}>
            <span className={`w-2 h-2 rounded-full bg-${ACCENT}-400 animate-pulse`}></span>
            <span className={`text-${ACCENT}-300 text-sm font-medium`}>AI-Powered</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Real Estate Listing & Property Pitch Generator</h1>
          <p className="text-gray-400 text-sm">Generate MLS listings, property pitches, and social media captions</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Property Type</label>
              <select name="propertyType" value={form.propertyType} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500">
                <option value="">Select type...</option>
                <option value="Single Family Home">Single Family Home</option>
                <option value="Condo / Townhouse">Condo / Townhouse</option>
                <option value="Multi-Family">Multi-Family</option>
                <option value="Luxury Estate">Luxury Estate</option>
                <option value="Vacation / Short-Term Rental">Vacation / Short-Term Rental</option>
                <option value="Land / Lot">Land / Lot</option>
                <option value="Commercial Property">Commercial Property</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Price</label>
              <input type="text" name="price" value={form.price} onChange={handleChange} required
                placeholder="e.g. $850,000"
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Bedrooms</label>
              <select name="bedrooms" value={form.bedrooms} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500">
                <option value="">Beds</option>
                {[0,1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n === 0 ? "Studio" : n}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Bathrooms</label>
              <select name="bathrooms" value={form.bathrooms} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500">
                <option value="">Baths</option>
                {[1,1.5,2,2.5,3,3.5,4,5].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Sq Ft</label>
              <input type="text" name="sqft" value={form.sqft} onChange={handleChange} required
                placeholder="e.g. 2,200"
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Location</label>
            <input type="text" name="location" value={form.location} onChange={handleChange} required
              placeholder="Street address, neighborhood, city, state"
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Key Features</label>
            <textarea name="keyFeatures" value={form.keyFeatures} onChange={handleChange} rows={3}
              placeholder="e.g. Ocean view, chef's kitchen, solar panels, smart home, pool, newly renovated..."
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500 resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Target Buyer (optional)</label>
            <input type="text" name="targetBuyer" value={form.targetBuyer} onChange={handleChange}
              placeholder="e.g. Young family, retiree, investor, first-time buyer..."
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-rose-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white bg-rose-600 hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
            {loading ? (
              <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating Listing…</>
            ) : "Generate Real Estate Listing & Pitch"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {result && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-rose-400"></div>
              <h2 className="text-lg font-semibold text-white">Generated Listing</h2>
            </div>
            <div className="bg-gray-900/80 border border-rose-500/30 rounded-2xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
                {result.split("\n").map((line, i) => {
                  if (line.startsWith("## ")) return <h3 key={i} className="text-rose-300 font-bold text-base mt-4 mb-2">{line.replace("## ", "")}</h3>;
                  if (line.startsWith("**")) return <p key={i} className="font-semibold text-white mt-2">{line}</p>;
                  return <p key={i} className="mb-1 leading-relaxed">{line || "\u00A0"}</p>;
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
