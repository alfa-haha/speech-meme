export interface FaqItem {
  question: string
  answer: string
}

export const compactFaqItems: FaqItem[] = [
  {
    question: 'Is this speech bubble editor free and watermark-free?',
    answer:
      'Yes. SpeechMeme is free to use and exports both transparent PNG and static GIF with no watermark. Upload an image, add your speech bubbles, and download the result without creating an account.',
  },
  {
    question: 'Are my images uploaded to your servers?',
    answer:
      'No. SpeechMeme uses private in-browser editing. Your images are processed locally in your browser and are not uploaded to our server.',
  },
  {
    question: 'How many bubble styles and text options are available?',
    answer:
      'You get 15 bubble styles, 5 text presets, and up to 2 speech bubbles per image. It is built for quick, readable meme edits rather than complex layouts.',
  },
  {
    question: 'What export formats do you support? Is GIF animated?',
    answer:
      'SpeechMeme supports transparent PNG export and static GIF export. PNG is best for clean quality, transparent overlays, and design reuse. Static GIF is single-frame only, so it works well for Discord saving, favorites, and quick chat reuse. Multi-frame animated GIF editing is not supported.',
  },
]
