export const metadata = {
  title: 'Privacy Policy — SpeechMeme.org',
  description: 'Understand how SpeechMeme.org handles your images and data.'
}

export default function PrivacyPage() {
  return (
    <div className="container-site py-16">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold gradient-text">Privacy Policy</h1>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme.org processes all editing actions locally in your browser. Images never leave your
          device and we do not store the text you type into speech bubbles. LocalStorage is only used to
          remember your preferred bubble and text settings for convenience.
        </p>
        <p className="text-gray-text leading-relaxed">
          If you choose to download or copy a generated image, it is saved only to your device or clipboard.
          When visiting external gallery links referenced from SpeechMeme.org, please refer to the respective
          service policies. For any privacy-related questions contact us at contact@speechmeme.org.
        </p>
      </div>
    </div>
  )
}
