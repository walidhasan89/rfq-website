import { useEffect, useRef, useState } from 'react';
import { promoVideo } from '@/data/promoVideo';

function usePageDark() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setDark(root.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return dark;
}

export default function PromoVideo() {
  const dark = usePageDark();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const ink = dark ? 'text-white' : 'text-slate-950';
  const muted = dark ? 'text-slate-300' : 'text-slate-600';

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
    <section id="product-demo" className="scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="product-demo-heading">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">Product video</p>
        <h2 id="product-demo-heading" className={`mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${ink}`}>
          See how it works
        </h2>
        <p className={`mx-auto mt-3 max-w-2xl text-base leading-7 ${muted}`}>
          Forty seconds, with music. Press play to watch an RFQ email move through RFQ AutoPilot into a branded quotation. Sound stays off until you start it.
        </p>

        <div className="relative mx-auto mt-8 aspect-video w-full max-w-4xl overflow-hidden rounded-3xl bg-slate-950 shadow-2xl shadow-blue-950/20 max-md:aspect-[9/16] max-md:max-w-[300px]">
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
              className="absolute inset-0 z-10 flex items-center justify-center"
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
              <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-blue-700 shadow-lg">
                <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                  <path d="M8 5v14l11-7L8 5Z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>

      <noscript>
        <video controls playsInline preload="none" poster={promoVideo.widePoster} width={promoVideo.width} height={promoVideo.height}>
          <source src={promoVideo.wideSrc} type="video/mp4" />
        </video>
      </noscript>
    </section>
  );
}
