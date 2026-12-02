import { site } from './site';

const baseUrl = site.url.replace(/\/$/, '');

export const promoVideo = {
  name: 'See how RFQ AutoPilot works',
  description:
    'A 40-second product video of RFQ AutoPilot in the browser. An RFQ email is opened, the request is read, and a branded quotation is prepared. The video has music and on-screen captions.',
  thumbnailPath: '/video/rfq-autopilot-poster.webp',
  wideSrc: '/video/rfq-autopilot-promo-16x9.mp4',
  tallSrc: '/video/rfq-autopilot-promo-9x16.mp4',
  widePoster: '/video/rfq-autopilot-poster.webp',
  tallPoster: '/video/rfq-autopilot-poster-9x16.webp',
  // Full ISO 8601 with timezone — Google Search Console rejects date-only values.
  uploadDate: '2026-12-01T00:00:00+06:00',
  duration: 'PT40S',
  width: 1280,
  height: 720,
} as const;

function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl.replace(/\/$/, '') || pathOrUrl;
  }
  return `${baseUrl}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function promoVideoSchema(pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: promoVideo.name,
    description: promoVideo.description,
    thumbnailUrl: absoluteUrl(promoVideo.thumbnailPath),
    uploadDate: promoVideo.uploadDate,
    duration: promoVideo.duration,
    contentUrl: absoluteUrl(promoVideo.wideSrc),
    embedUrl: absoluteUrl(pageUrl),
    width: promoVideo.width,
    height: promoVideo.height,
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: baseUrl,
      logo: absoluteUrl('/logo.png'),
    },
  };
}
