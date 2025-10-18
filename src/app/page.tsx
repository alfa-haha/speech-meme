import MemeEditor from '@/components/editor/MemeEditor'
import { ToastProvider } from '@/components/ui/Toast'
import { Zap, Shield, Palette, MessageCircle, Clock, Users } from 'lucide-react'

export default function Home() {
  return (
    <ToastProvider>
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6 hero-icon">
              <MessageCircle className="w-10 h-10 text-primary icon-glow" />
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold gradient-text mb-6 leading-tight">
              Your Go-To<br />Speech Meme Generator
            </h1>
            <p className="text-xl text-gray-text mb-8 max-w-3xl mx-auto leading-relaxed">
              Add speech bubbles and text dialogue to any image, quickly create shareable Meme PNG pictures.
              Free to use, no registration required, all processing done locally.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-center gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">30s</div>
              <div className="text-sm text-gray-text">Create Time</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">100%</div>
              <div className="text-sm text-gray-text">Private</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">PNG</div>
              <div className="text-sm text-gray-text">High Quality</div>
            </div>
          </div>
        </div>
      </section>

      {/* Editor Container */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold gradient-text mb-2">Create Your Meme</h2>
            <p className="text-gray-text">Upload an image and start adding speech bubbles</p>
          </div>
          <MemeEditor />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              Why Choose SpeechMeme.org?
            </h2>
            <p className="text-lg text-gray-text max-w-2xl mx-auto">
              Designed for Discord users and meme creators, providing the easiest speech bubble editing experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Lightning Fast</h3>
                <p className="text-gray-text leading-relaxed">
                  No learning curve, create your first meme in under 30 seconds with our intuitive interface
                </p>
                <div className="mt-4 flex items-center text-sm text-primary">
                  <Clock className="w-4 h-4 mr-1" />
                  &lt; 30 seconds
                </div>
              </div>
            </div>

            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Privacy First</h3>
                <p className="text-gray-text leading-relaxed">
                  All image processing is done locally in your browser, never uploaded to any servers
                </p>
                <div className="mt-4 flex items-center text-sm text-green-400">
                  <Shield className="w-4 h-4 mr-1" />
                  100% Private
                </div>
              </div>
            </div>

            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Palette className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Professional Quality</h3>
                <p className="text-gray-text leading-relaxed">
                  High-quality PNG export with transparent background, perfect for any platform
                </p>
                <div className="mt-4 flex items-center text-sm text-purple-400">
                  <Palette className="w-4 h-4 mr-1" />
                  HD Export
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-text">
              Everything you need to know about SpeechMeme.org
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "Is SpeechMeme.org really free?",
                answer: "Yes, completely free! No hidden costs, pay nothing to use all features.",
                icon: "💰"
              },
              {
                question: "Do I need to create an account?",
                answer: "No! You can start creating immediately without registration or login.",
                icon: "🚀"
              },
              {
                question: "What image formats are supported?",
                answer: "Supports JPG, PNG, WEBP formats, recommended file size under 5MB.",
                icon: "📁"
              },
              {
                question: "Can I use this for commercial purposes?",
                answer: "Yes! All memes you create are yours to use however you want.",
                icon: "💼"
              },
              {
                question: "Is my data safe?",
                answer: "Absolutely! All processing happens locally in your browser. Nothing ever leaves your device.",
                icon: "🔒"
              }
            ].map((faq, index) => (
              <div key={index} className="card-primary group cursor-pointer">
                <div className="flex items-start space-x-4">
                  <div className="text-2xl">{faq.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-primary-light transition-colors">
                      {faq.question}
                    </h3>
                    <p className="text-gray-text leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="card-primary p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-primary icon-glow" />
            </div>
            <h2 className="text-3xl font-bold gradient-text mb-4">
              Ready to Create Amazing Memes?
            </h2>
            <p className="text-lg text-gray-text mb-8">
              Join thousands of users creating memes every day with SpeechMeme.org
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary text-lg px-8 py-4">
                <MessageCircle className="w-5 h-5" />
                Start Creating Now
              </button>
              <button className="btn-secondary text-lg px-8 py-4">
                View Examples
              </button>
            </div>
          </div>
        </div>
      </section>
      </div>
    </ToastProvider>
  )
}