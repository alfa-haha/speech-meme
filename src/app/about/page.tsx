export const metadata = {
  title: 'About — SpeechMeme.org',
  description: 'Learn more about SpeechMeme.org and the mission behind the meme generator.'
}

export default function AboutPage() {
  return (
    <div className="container-site py-16">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold gradient-text">About SpeechMeme.org</h1>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme.org is a lightweight meme editor focused on the classic speech bubble format.
          The project takes inspiration from the original speechmeme.com community and aims to offer
          a faster, privacy-friendly alternative that runs entirely in the browser.
        </p>
        <p className="text-gray-text leading-relaxed">
          We built this MVP to help Discord sticker creators and meme makers ship quick ideas without
          dealing with complex design tools. No accounts, no uploads to remote servers—just drag in an
          image, add bubbles and dialogue, then export or copy the final PNG.
        </p>
      </div>
    </div>
  )
}
