import { useRef, useState } from 'react';
import { promoVideo } from '@/data/promoVideo';

/**
 * Theme colors for this section come from CSS (`html.dark #product-demo`),
 * not from React state. That keeps SSR HTML and the first client render
 * identical, and still follows the document theme set before hydration.
 */
export default function PromoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    const narrow = window.matchMedia('(max-width: 767px)').matches;
    if (narrow && video.getAttribute('src') !== promoVideo.tallSrc) {
      video.src = promoVideo.tallSrc;
    }
    setPlaying(true);
    void video.play();
  };

  return (
    <section
      id="product-demo"
      className="product-demo relative scroll-mt-28 overflow-hidden bg-slate-50 px-4 py-20 text-slate-950 sm:px-6 lg:px-8 lg:py-28"
      aria-labelledby="product-demo-heading"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="product-demo-orb-a absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-blue-300/40 blur-[120px]" />
        <div className="product-demo-orb-b absolute bottom-0 right-0 h-[360px] w-[420px] rounded-full bg-indigo-200/50 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(59,130,246,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.7) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="product-demo-badge mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />
          Product video
        </div>

        <h2
          id="product-demo-heading"
          className="product-demo-title text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
        >
          See how it <span className="gradient-text">works</span>
        </h2>
        <p className="product-demo-muted mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Forty seconds, with music. Press play to watch an RFQ email move through RFQ AutoPilot into a branded
          quotation. Sound stays off until you start it.
        </p>

        <div className="product-demo-frame relative mx-auto mt-10 aspect-video w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-2xl shadow-slate-300/40 max-md:aspect-[9/16] max-md:max-w-[320px]">
          <video
            ref={videoRef}
            className="h-full w-full bg-slate-950 object-contain"
            controls={playing}
            playsInline
            preload="none"
            width={promoVideo.width}
            height={promoVideo.height}
            aria-label={promoVideo.name}
          >
            <source src={promoVideo.wideSrc} type="video/mp4" />
          </video>

          {!playing && (
            <button
              type="button"
              className="group absolute inset-0 z-10 flex flex-col items-center justify-center gap-4"
              onClick={play}
              aria-label="Play the RFQ AutoPilot product video"
            >
              <img
                src={promoVideo.widePoster}
                alt=""
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                className="absolute inset-0 hidden h-full w-full object-cover md:block"
              />
              <img
                src={promoVideo.tallPoster}
                alt=""
                width={720}
                height={1280}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                className="absolute inset-0 h-full w-full object-cover md:hidden"
              />

              {/* Dim poster so the in-image Chrome CTA does not compete with play */}
              <span className="absolute inset-0 bg-slate-950/78" aria-hidden="true" />
              <span
                className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/20 to-slate-950/85"
                aria-hidden="true"
              />

              <span className="relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl shadow-blue-600/40 transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-500">
                <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className="ml-1">
                  <path d="M8 5v14l11-7L8 5Z" />
                </svg>
              </span>
              <span className="relative rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
                Watch demo · 40 seconds
              </span>
            </button>
          )}
        </div>
      </div>

      <noscript>
        <video
          controls
          playsInline
          preload="none"
          poster={promoVideo.widePoster}
          width={promoVideo.width}
          height={promoVideo.height}
        >
          <source src={promoVideo.wideSrc} type="video/mp4" />
        </video>
      </noscript>
    </section>
  );
}
