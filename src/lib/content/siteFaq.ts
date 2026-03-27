export interface FaqItem {
  question: string
  answer: string
}

export const compactFaqItems: FaqItem[] = [
  {
    question: 'Is this speech bubble editor free and watermark-free?',
    answer:
      'Yes. SpeechMeme is free to use and exports transparent PNG images with no watermark. You can upload an image, add speech bubbles and captions, and download a clean PNG without creating an account.',
  },
  {
    question: 'Are my images uploaded to your servers?',
    answer:
      'No. SpeechMeme uses private in-browser editing. Your images are processed locally in your browser and are not uploaded to our server.',
  },
  {
    question: 'How many bubble styles and text options are available?',
    answer:
      'The editor includes 15 bubble styles and 5 text presets. Pick a style, add a short caption, and export as a transparent PNG when needed, always watermark-free.',
  },
  {
    question: 'Is there a limit on how many speech bubbles I can add? Do you support GIF?',
    answer:
      'You can add up to 2 speech bubbles per image in the current version. Export supports PNG plus a Discord-friendly static GIF option. Editing is private in-browser, and PNG exports have no watermark.',
  },
]
