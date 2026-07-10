"use client";

import { useEffect, useRef, useState } from "react";

const VIDEOS = [
  {
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4",
    label: "Golden Hour",
  },
  {
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4",
    label: "Still Water",
  },
  {
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4",
    label: "Deep Woods",
  },
  {
    src: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4",
    label: "Quiet Dawn",
  },
];

const OVERLAY_PNG =
  "https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png";

const STATS = [
  "Custom-coded, never templated",
  "End-to-end, one builder",
  "Fast, SEO-ready builds",
  "Now taking new projects",
];

const DARK = "#182C41"; // Deep Woods (index 2) content color
const SANS = "system-ui, sans-serif";

export function LumoraHero() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  // which videos are allowed to download — only the first at boot
  const [loaded, setLoaded] = useState<boolean[]>([true, false, false, false]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const isDark = activeVideo === 2;
  const content = isDark ? DARK : "#ffffff";

  const load = (i: number) =>
    setLoaded((prev) => (prev[i] ? prev : prev.map((v, k) => (k === i ? true : v))));

  // once the first video is playing, quietly preload the rest in the background
  useEffect(() => {
    const first = videoRefs.current[0];
    if (!first) return;
    const preloadRest = () => setLoaded([true, true, true, true]);
    if (!first.paused && first.readyState >= 3) {
      preloadRest();
      return;
    }
    first.addEventListener("playing", preloadRest, { once: true });
    return () => first.removeEventListener("playing", preloadRest);
  }, []);

  const switchVideo = (i: number) => {
    if (i === activeVideo || isTransitioning) return;
    load(i);
    const el = videoRefs.current[i];
    if (el) el.play().catch(() => {});
    setActiveVideo(i);
    setIsTransitioning(true);
    setTimeout(() => setIsTransitioning(false), 1000); // matches CSS crossfade
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* instant gradient backdrop so there's never a black flash while video buffers */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg,#3a4a7a 0%,#8b6f9e 45%,#c98a86 72%,#4a3b52 100%)",
        }}
      />

      {/* video stack */}
      {VIDEOS.map((v, i) => (
        <video
          key={v.src}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          src={loaded[i] ? v.src : undefined}
          autoPlay={i === 0}
          muted
          loop
          playsInline
          preload={i === 0 ? "auto" : "none"}
          onMouseEnter={() => load(i)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
            i === activeVideo ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* transparent PNG overlay */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={OVERLAY_PNG}
        alt=""
        aria-hidden
        className="train-bob pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover"
      />

      {/* content */}
      <div className="relative z-[2] flex h-full flex-col px-6 py-6 sm:px-10">
        {/* fixed site nav owns the top bar */}

        {/* hero content */}
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div
            className="liquid-glass rounded-full px-5 py-2 text-xs transition-colors duration-700 sm:text-sm"
            style={{ color: content, fontFamily: SANS }}
          >
            Elevate Studios — websites built to convert
          </div>

          <h1
            className="mt-6 max-w-4xl font-serif text-4xl leading-[1.1] transition-colors duration-700 sm:text-5xl md:text-7xl lg:text-[5.5rem]"
            style={{ color: content }}
          >
            Websites that turn
            <br />
            visitors into clients
          </h1>

          <p
            className="mt-6 max-w-xl text-sm leading-relaxed transition-colors duration-700 sm:text-base"
            style={{ color: content, fontFamily: SANS }}
          >
            Strategy, design, development and launch — handled end-to-end.
            Drop your email for a free quote, or start a project below.
          </p>

          {/* email capture */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="liquid-glass mt-8 flex w-full max-w-xs items-center gap-2 rounded-full p-1.5 pl-5 sm:max-w-sm"
          >
            <input
              type="email"
              placeholder="Your Best Email"
              className="w-full min-w-0 bg-transparent text-sm outline-none transition-colors duration-700 placeholder:opacity-60"
              style={{ color: content, fontFamily: SANS }}
            />
            <button
              type="submit"
              className="glass-btn shrink-0 rounded-full px-4 py-2.5 text-xs font-medium text-white sm:px-5 sm:text-sm"
              style={{ fontFamily: SANS }}
            >
              Get Early Access
            </button>
          </form>

          {/* video switcher */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {VIDEOS.map((v, i) => (
              <button
                key={v.label}
                onClick={() => switchVideo(i)}
                onMouseEnter={() => load(i)}
                className={`border-b-2 pb-1 text-xs tracking-wide transition-all duration-700 sm:text-sm ${
                  i === activeVideo
                    ? "opacity-100"
                    : "border-transparent opacity-50 hover:opacity-80"
                }`}
                style={{
                  color: content,
                  borderColor: i === activeVideo ? content : "transparent",
                  fontFamily: SANS,
                }}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* bottom stats — always white */}
        <div
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-white/70 sm:text-sm"
          style={{ fontFamily: SANS }}
        >
          {STATS.map((s, i) => (
            <span key={s} className="flex items-center gap-3">
              {s}
              {i < STATS.length - 1 && <span className="hidden sm:inline">|</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
