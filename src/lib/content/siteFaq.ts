export type SiteFaqItem = {
  question: string
  answer: string
}

export const SITE_FAQS: SiteFaqItem[] = [
  {
    question: 'Is SpeechMeme free to use?',
    answer:
      'Yes. SpeechMeme is free to use and exports both 2x transparent PNG and animated or single-frame GIFs with no watermark and no sign-up required.',
  },
  {
    question: 'Are my uploaded images kept private?',
    answer:
      'Your uploaded images and speech-bubble text are processed locally in your browser and are not uploaded to or stored on SpeechMeme servers.',
  },
  {
    question: 'What styles and editing options are included?',
    answer:
      'You get 8 editable vector bubble styles, 5 fonts, 5 color themes, 360-degree draggable tails, Discord transparent cutouts, and up to 4 independent bubbles per image.',
  },
  {
    question: 'Should I export as PNG or GIF?',
    answer:
      'PNG is best for crisp 2x quality, transparent overlays, and design reuse. GIF preserves multi-frame animation (auto-optimized to <=480px, <=15fps, <=60 frames, and <=10MB) and lets you star still or animated memes into Discord Favorites.',
  },
]
