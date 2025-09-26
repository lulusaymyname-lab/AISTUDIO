import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import LandingPagePreview from "./LandingPagePreview";

function App() {
  const [prompt, setPrompt] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [landingVisible, setLandingVisible] = useState(false);

  const generateCampaigns = async () => {
    const res = await fetch("/api/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    setResults(data.variations);
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-4xl font-extrabold text-center">
        AI Studio – Campaign Creator
      </h1>

      {/* Prompt input */}
      <div className="flex space-x-2 justify-center">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your product..."
          className="p-3 rounded w-2/3 text-black"
        />
        <button
          onClick={generateCampaigns}
          className="bg-blue-600 px-6 py-3 rounded text-white font-bold"
        >
          Generate
        </button>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {results.map((r, i) => (
          <div
            key={i}
            className="p-4 bg-gray-800 rounded-xl shadow-lg space-y-3"
          >
            <h2 className="text-xl font-bold">Campaign {i + 1}</h2>
            <p>{r}</p>
            <button className="bg-green-600 px-4 py-2 rounded">
              One-Click Launch (Meta)
            </button>
          </div>
        ))}
      </div>

      {/* Landing page preview */}
      <div className="text-center">
        <button
          className="bg-purple-600 px-6 py-3 rounded-lg"
          onClick={() => setLandingVisible(!landingVisible)}
        >
          {landingVisible ? "Hide Landing Page" : "Preview Landing Page"}
        </button>
      </div>

      {landingVisible && <LandingPagePreview />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
