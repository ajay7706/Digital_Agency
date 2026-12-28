/**
 * Photography & Video Portfolio Gallery.
 * Filterable by Project Type and Industry.
 * Note: Video entries use clean preview frames + play overlay modal (ready for Vimeo / Mux / MP4 URLs later).
 */

export const portfolioFilters = {
  types: ['All', 'Product', 'Fashion', 'Food', 'Corporate & Events', 'Drone', 'Video & Reels'],
  industries: ['All', 'Beauty & Skincare', 'Consumer Tech', 'Hospitality', 'Apparel', 'Enterprise', 'Architecture'],
};

export const portfolioItems = [
  {
    id: 'pf-1',
    title: 'Minimalist Serum Studio Series',
    type: 'Product',
    industry: 'Beauty & Skincare',
    mediaKind: 'image',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80',
    alt: 'Minimalist glass skincare serum bottle on pale stone pedestal',
    caption: 'Concept Work — Daylight commercial packshot & editorial plinth styling.',
  },
  {
    id: 'pf-2',
    title: 'Acoustic Headphone Campaign Film Still',
    type: 'Video & Reels',
    industry: 'Consumer Tech',
    mediaKind: 'video',
    duration: '0:45 Showreel Cut',
    aspect: 'aspect-[16/10]',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Commercial studio headphones preview frame for video reel',
    caption: 'Concept Work — Video preview placeholder. Connect Vimeo, YouTube, or self-hosted MP4 URL.',
  },
  {
    id: 'pf-3',
    title: 'Architectural Tailoring Lookbook',
    type: 'Fashion',
    industry: 'Apparel',
    mediaKind: 'image',
    aspect: 'aspect-[4/5]',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
    alt: 'Modern minimalist fashion lookbook studio portrait',
    caption: 'Concept Work — Crisp studio lookbook frame suited to PDP and editorial banners.',
  },
  {
    id: 'pf-4',
    title: 'Specialty Coffee Morning Editorial',
    type: 'Food',
    industry: 'Hospitality',
    mediaKind: 'image',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    alt: 'Overhead artisanal coffee table scene in bright morning light',
    caption: 'Concept Work — Beverage styling and natural daylight table composition.',
  },
  {
    id: 'pf-5',
    title: 'Coastal Architectural Aerial Survey',
    type: 'Drone',
    industry: 'Architecture',
    mediaKind: 'video',
    duration: '0:32 Aerial Cut',
    aspect: 'aspect-[16/10]',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    alt: 'Aerial architectural view of contemporary glass building facade',
    caption: 'Concept Work — Drone visual placeholder demonstrating video modal playback UI.',
  },
  {
    id: 'pf-6',
    title: 'Executive Keynote & Summit Coverage',
    type: 'Corporate & Events',
    industry: 'Enterprise',
    mediaKind: 'image',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern corporate conference keynote hall with crisp stage lighting',
    caption: 'Concept Work — Wide-angle keynote documentation and press kit photography.',
  },
  {
    id: 'pf-7',
    title: 'Timepiece Precision Packshot',
    type: 'Product',
    industry: 'Consumer Tech',
    mediaKind: 'image',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clean studio commercial shot of minimalist wristwatch',
    caption: 'Concept Work — Retouched studio hero suited for e-commerce and paid shopping.',
  },
  {
    id: 'pf-8',
    title: 'Studio Brand Film Behind the Scenes',
    type: 'Video & Reels',
    industry: 'Enterprise',
    mediaKind: 'video',
    duration: '1:15 Brand Film',
    aspect: 'aspect-[16/10]',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Film director and camera crew shooting on location',
    caption: 'Concept Work — Flagship brand film placeholder preview frame.',
  },
  {
    id: 'pf-9',
    title: 'Espresso Pour Vertical Reel Frame',
    type: 'Food',
    industry: 'Hospitality',
    mediaKind: 'video',
    duration: '0:18 Short Reel',
    aspect: 'aspect-[4/3]',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    alt: 'Close-up editorial coffee pour frame for vertical social reel',
    caption: 'Concept Work — High-contrast motion reel preview for Instagram and Shorts.',
  },
];
