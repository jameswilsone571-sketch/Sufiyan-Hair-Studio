export const SERVICES = [
  {
    id: 'cutting-styling',
    title: 'Hair Cutting & Styling',
    short: 'Cutting & Styling',
    description:
      'Precision cutting shaped around your features, hair texture and lifestyle — finished with a style that feels effortless to wear every day.',
    image: '/images/service-cut.jpg',
    alt: 'Hair stylist carefully cutting and sectioning a client’s hair in a bright salon',
    tag: 'Shape & detail',
  },
  {
    id: 'colouring',
    title: 'Hair Colouring',
    short: 'Hair Colouring',
    description:
      'From soft, lived-in tones to a complete transformation, colour that enhances your natural beauty and grows out beautifully.',
    image: '/images/service-colour.jpg',
    alt: 'Woman with long flowing violet-toned styled hair',
    tag: 'Colour artistry',
  },
  {
    id: 'treatments',
    title: 'Hair Treatments',
    short: 'Hair Treatments',
    description:
      'Restorative care tailored to your hair’s condition — leaving it feeling stronger, smoother and full of natural shine.',
    image: '/images/service-treatment.jpg',
    alt: 'Client enjoying a relaxing hair wash treatment at a salon basin',
    tag: 'Care & restoration',
  },
  {
    id: 'styling-finishing',
    title: 'Hair Styling & Finishing',
    short: 'Styling & Finishing',
    description:
      'Polished blowouts, soft waves and occasion styling — finished to perfection so you leave looking and feeling your best.',
    image: '/images/service-styling.jpg',
    alt: 'Stylist creating soft curls with a curling wand, seen from behind',
    tag: 'The perfect finish',
  },
  {
    id: 'transformation',
    title: 'Hair Transformation',
    short: 'Hair Transformation',
    description:
      'Ready for a change? A considered new look, planned around you — from a bold restyle to a subtle refresh that reignites your confidence.',
    image: '/images/service-consult.jpg',
    alt: 'Stylist and smiling client admiring a fresh new hairstyle in the studio',
    tag: 'A new you',
  },
  {
    id: 'consultations',
    title: 'Personalised Hair Consultations',
    short: 'Consultation',
    description:
      'Start with a conversation. Share your goals, ask questions and leave with an honest plan for your hair — no pressure, just guidance.',
    image: '/images/service-finish.jpg',
    alt: 'Professional hairdresser blow-drying and styling a client’s hair with a round brush',
    tag: 'Begin the conversation',
  },
] as const

export type ServiceId = (typeof SERVICES)[number]['id']

export const GALLERY = [
  { src: '/images/gallery-volume.jpg', title: 'Volume & Movement', note: 'Editorial styling', alt: 'Woman with voluminous curly styled hair against a dark studio background' },
  { src: '/images/gallery-blonde-waves.jpg', title: 'Soft Glamour Waves', note: 'Styling & finishing', alt: 'Woman with long blonde glamour waves in a studio portrait' },
  { src: '/images/gallery-studio-waves.jpg', title: 'Effortless Texture', note: 'Cut & styled finish', alt: 'Woman with loose wavy hair in a moody studio portrait' },
  { src: '/images/gallery-updo.jpg', title: 'The Polished Updo', note: 'Occasion styling', alt: 'Back view of an elegant blonde updo being finished by a stylist' },
  { src: '/images/gallery-long-brown.jpg', title: 'Long & Luminous', note: 'Colour & shine', alt: 'Woman with long glossy brown hair outdoors at golden hour' },
  { src: '/images/gallery-bun.jpg', title: 'Sleek & Sculpted', note: 'Editorial finish', alt: 'Studio portrait of a woman with a sleek top bun' },
  { src: '/images/gallery-brunette-waves.jpg', title: 'Classic Hollywood Wave', note: 'Styling & finishing', alt: 'Woman with dark brunette cascading waves wearing an off-shoulder dress' },
  { src: '/images/gallery-updo-red.jpg', title: 'Romantic Updo', note: 'Occasion styling', alt: 'Woman with an elegant red updo hairstyle holding flowers' },
  { src: '/images/gallery-bob.jpg', title: 'The Modern Bob', note: 'Cut & style', alt: 'Smiling woman with a blonde bob haircut outdoors' },
] as const

export const BOOKING_TIMES = ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM', '6:00 PM'] as const

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Contact', href: '#contact' },
] as const
