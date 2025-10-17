import MemeEditor from '@/components/editor/MemeEditor'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-light-text mb-6">
            Your Go-To Speech Meme Generator
          </h1>
          <p className="text-xl text-gray-text mb-8 max-w-3xl mx-auto">
            Add speech bubbles and text dialogue to any image, quickly create shareable Meme PNG pictures.
            Free to use, no registration required, all processing done locally.
          </p>
        </div>
      </section>

      {/* Editor Container */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <MemeEditor />
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-bg/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-light-text mb-4">
              Why Choose SpeechMeme.org?
            </h2>
            <p className="text-gray-text max-w-2xl mx-auto">
              Designed for Discord users and meme creators, providing the easiest speech bubble editing experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-light-text mb-2">Fast & Simple</h3>
              <p className="text-gray-text">No learning curve, create your first meme in under 30 seconds</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-light-text mb-2">Privacy First</h3>
              <p className="text-gray-text">All image processing is done locally, never uploaded to servers</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold text-light-text mb-2">Professional Quality</h3>
              <p className="text-gray-text">High-quality PNG export with transparent background, perfect for any scenario</p>
            </div>
          </div>
        </div>
      </section>

      {/* More SEO Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-light-text mb-8">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto text-left space-y-6">
              <div className="bg-gray-800/30 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-light-text mb-2">
                  Is SpeechMeme.org really free?
                </h3>
                <p className="text-gray-text">
                  Yes, completely free! No hidden costs, pay nothing to use all features.
                </p>
              </div>
              <div className="bg-gray-800/30 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-light-text mb-2">
                  Do I need to create an account?
                </h3>
                <p className="text-gray-text">
                  No! You can start creating immediately without registration or login.
                </p>
              </div>
              <div className="bg-gray-800/30 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-light-text mb-2">
                  What image formats are supported?
                </h3>
                <p className="text-gray-text">
                  Supports JPG, PNG, WEBP formats, recommended file size under 5MB.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}