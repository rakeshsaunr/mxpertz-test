import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

const API_URL = "https://mxpertztestapi.onrender.com/api/sciencefiction";

const statusConfig = {
  New: {
    color: "bg-blue-500",
    text: "text-blue-600",
  },
  "In Progress": {
    color: "bg-yellow-400",
    text: "text-yellow-500",
  },
  Completed: {
    color: "bg-green-400",
    text: "text-green-500",
  },
};

const safeImage = (story) => {
  const img = story.image || story.coverImage;
  if (!img || img.includes("localhost")) {
    return "https://via.placeholder.com/400x260";
  }
  return img;
};

// LazyImage: loads placeholder first, swaps to real src when the element comes into view.
// Also includes a loading="lazy" attribute as a progressive enhancement.
function LazyImage({ src, alt, className }) {
  const imgRef = useRef(null);
  const [loadedSrc, setLoadedSrc] = useState(
    "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" // transparent 1x1
  );

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;

    // If browser supports native lazy loading we still observe to swap src when visible
    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setLoadedSrc(src);
              observer.disconnect();
            }
          });
        },
        { rootMargin: "200px" }
      );
      observer.observe(el);
    } else {
      // fallback: load immediately
      setLoadedSrc(src);
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={loadedSrc}
      data-src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.src = "https://via.placeholder.com/400x260";
      }}
    />
  );
}

export default function ScienceFiction() {
  const [stories, setStories] = useState([]);
  const [filter, setFilter] = useState(null);

  useEffect(() => {
    axios.get(API_URL).then((res) => {
      setStories(Array.isArray(res.data) ? res.data : res.data?.data || []);
    });
  }, []);

  const filteredStories = filter
    ? stories.filter((s) => (s.status || s.state) === filter)
    : stories;

  return (
    <div className="min-h-screen bg-[#0b0620] text-white">
      {/* HERO */}
      <div className="relative bg-[url('https://images.unsplash.com/photo-1543722530-d2c3201371e7')] bg-cover bg-center rounded-b-[60px] overflow-hidden">
        <div className="bg-black/60 backdrop-blur-sm px-8 py-10">
          {/* NAV */}
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold flex items-center gap-2">🧠 BrainyLingo</h1>

            <div className="flex gap-6 text-sm opacity-90">
              <span>Home</span>
              <span>Leaderboard</span>
              <span>Daily Quiz</span>
              <span>Genre</span>
            </div>

            <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2 rounded-full text-sm font-semibold">
              Sign Out
            </button>
          </div>

          {/* TITLE */}
          <h2 className="text-center text-4xl font-bold mt-10">Science Fiction Stories</h2>

          {/* FILTERS */}
          <div className="flex justify-center gap-4 mt-8 flex-wrap">
            {Object.keys(statusConfig).map((key) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-lg ${
                  statusConfig[key].color
                } ${filter === key ? "scale-105" : ""}`}
              >
                {key}
              </button>
            ))}

            <button
              onClick={() => setFilter(null)}
              className="px-6 py-3 rounded-full bg-purple-500 font-semibold shadow-lg"
            >
              Clear All
            </button>
          </div>
        </div>
      </div>

      {/* CARDS */}
      <div className="max-w-[1300px] mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredStories.slice(0, 12).map((story, idx) => {
          const status = story.status || story.state || "New";
          const imgUrl = safeImage(story);
          return (
            <div
              key={idx}
              className="bg-gradient-to-b from-[#3b2b8f] to-[#1b134a] rounded-2xl p-4 shadow-2xl hover:-translate-y-2 transition"
            >
              <LazyImage
                src={imgUrl}
                alt={story.title || story.name}
                className="rounded-xl h-44 w-full object-cover"
              />

              <h3 className="mt-4 font-semibold text-sm">{story.title || story.name}</h3>

              <div
                className={`mt-4 py-1 rounded-full text-center text-sm font-semibold bg-white ${
                  statusConfig[status]?.text
                }`}
              >
                {status}
              </div>
            </div>
          );
        })}
      </div>

      {/* PAGINATION MOCK */}
      <div className="flex justify-between px-10 pb-10 text-sm opacity-70">
        <span>‹ Previous</span>
        <span>Next ›</span>
      </div>
    </div>
  );
}
