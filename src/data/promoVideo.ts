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
  uploadDate: '2026-12-01',
  duration: 'PT40S',
  width: 1280,
  height: 720,
} as const;

export function promoVideoSchema(pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: promoVideo.name,
    description: promoVideo.description,
    thumbnailUrl: `${baseUrl}${promoVideo.thumbnailPath}`,
    uploadDate: promoVideo.uploadDate,
    duration: promoVideo.duration,
    contentUrl: `${baseUrl}${promoVideo.wideSrc}`,
    embedUrl: pageUrl,
    width: promoVideo.width,
    height: promoVideo.height,
    publisher: {
      '@type': 'Organization',
      name: site.name,
      url: baseUrl,
      logo: `${baseUrl}/logo.png`,
    },
  };
}
