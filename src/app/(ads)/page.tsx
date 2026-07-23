import type { Metadata } from 'next'
import EditorLoader from '@/components/editor/EditorLoader'
import { ToastProvider } from '@/components/ui/Toast'
import { Zap, Shield, Palette, MessageCircle, Clock, Users } from 'lucide-react'
import JsonLd from '@/components/seo/JsonLd'
import Link from 'next/link'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'SpeechMeme - Free Speech Bubble Meme Generator',
  description:
    'Add speech bubbles and captions to any image, then export as PNG or static GIF. Free, fast, private in-browser, and no watermark.',
  path: '/',
})

export default function Home() {
  return (
    <ToastProvider>
      <div className="min-h-screen">
        <JsonLd
          id="ld-faq"
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'SpeechMeme 是否免费？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '完全免费，无需注册。',
                },
              },
              {
                '@type': 'Question',
                name: '我的图片会被上传到服务器吗？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '不会。所有编辑在浏览器本地进行，图片不会上传到服务器。',
                },
              },
              {
                '@type': 'Question',
                name: '支持哪些图片格式和大小？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '支持 JPG、PNG、JPEG、WEBP 上传，最大 5MB；导出支持透明 PNG 和 static GIF。static GIF 为单帧，不支持多帧动画 GIF 编辑。',
                },
              },
              {
                '@type': 'Question',
                name: '可以一键复制图片吗？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '桌面浏览器支持一键复制到剪贴板。移动端/Safari 会隐藏复制按钮，可使用下载功能。',
                },
              },
              {
                '@type': 'Question',
                name: '作品会被公开展示吗？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '带文字图片不公开展示；仅无文字图片允许展示于 gallery（如启用）。',
                },
              },
              {
                '@type': 'Question',
                name: '需要登录吗？',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '创作与导出不需要登录；仅在外部 gallery 删除自己作品时需要登录（如启用）。',
                },
              },
            ],
          }}
        />
      {/* Hero Section */}
      <section className="section-hero hero-bg">
        <div className="container-site text-center">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6 hero-icon">
              <MessageCircle className="w-10 h-10 text-primary icon-glow" />
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Create <span className="gradient-key">Speech Memes</span> in Seconds
            </h1>
            <p className="text-lg sm:text-xl text-gray-text mb-8 max-w-3xl mx-auto leading-relaxed">
              Add speech bubbles or captions to any image, then export as PNG or static GIF.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-x-4 md:flex md:justify-center md:gap-12 text-center">
            <div>
              <div className="text-xl md:text-2xl font-bold text-primary">30s</div>
              <div className="text-xs md:text-sm text-gray-text font-medium">Create Time</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold text-primary">100%</div>
              <div className="text-xs md:text-sm text-gray-text font-medium">Private</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold text-primary">PNG + GIF</div>
              <div className="text-xs md:text-sm text-gray-text font-medium">Easy Export</div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Editor Container (lazy-loaded editor bundle) */}
      <section id="editor" className="section-standard section-tight-top">
        <div className="container-site">
          <EditorLoader />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section-standard">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-3">How It Works</h2>
            <p className="text-lg text-gray-text">Three Steps to Meme Gold</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-primary h-full">
              <div className="text-sm font-semibold text-primary mb-2">Step 1</div>
              <h3 className="text-xl font-semibold mb-2">Upload Any Image</h3>
              <p className="text-gray-text">
                Drag, drop, or paste. Your cat photo, screenshot, or that perfect reaction face—anything works.
              </p>
            </div>

            <div className="card-primary h-full">
              <div className="text-sm font-semibold text-primary mb-2">Step 2</div>
              <h3 className="text-xl font-semibold mb-2">Choose Your Bubble & Text</h3>
              <p className="text-gray-text">
                Browse 15 speech bubble styles and 5 text templates. Customize what your meme says in seconds.
              </p>
            </div>

            <div className="card-primary h-full">
              <div className="text-sm font-semibold text-primary mb-2">Step 3</div>
              <h3 className="text-xl font-semibold mb-2">Export & Share Instantly</h3>
              <p className="text-gray-text">
                Export as PNG or static GIF. Desktop users can also copy PNG for instant pasting into Discord, Reddit, or docs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-prominent" style={{ background: 'linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)' }}>
        <div className="container-site">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              Why Choose SpeechMeme?
            </h2>
            <p className="text-lg text-gray-text max-w-2xl mx-auto">
              Why Meme Creators Choose SpeechMeme
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-8 h-8 text-primary icon-glow" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Lightning Fast</h3>
                <p className="text-gray-text leading-relaxed">
                  Speech bubble maker built for speed. Most memes are done before you finish your coffee. No loading screens, no lag—just create.
                </p>
                <div className="mt-4 flex items-center text-sm text-primary">
                  <Clock className="w-4 h-4 mr-1" />
                  &lt; 30 seconds
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Always Free, Always Clean</h3>
                <p className="text-gray-text leading-relaxed">
                  Zero cost. Zero watermarks. Zero limits. This is a true free speech meme tool that respects your creativity.
                </p>
                <div className="mt-4 flex items-center text-sm text-green-400">
                  <Shield className="w-4 h-4 mr-1" />
                  No Watermarks
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Desktop Copy Magic</h3>
                <p className="text-gray-text leading-relaxed">
                  One click copies your meme to clipboard. Paste it anywhere—Discord threads, Reddit comments, Facebook groups. No saving, no uploading.
                </p>
                <div className="mt-4 flex items-center text-sm text-blue-400">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  One-click Copy
                </div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Palette className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">15 Bubble Styles That Fit Every Mood</h3>
                <p className="text-gray-text leading-relaxed">
                  Shout, whisper, think, or scream. Our speech bubble collection covers reactions from subtle to chaotic.
                </p>
                <div className="mt-4 flex items-center text-sm text-purple-400">
                  <Palette className="w-4 h-4 mr-1" />
                  15 Styles
                </div>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">Text Templates for Instant Wit</h3>
                <p className="text-gray-text leading-relaxed">
                  Start with 5 proven writing memes templates. Tweak the words, keep the format, nail the joke.
                </p>
                <div className="mt-4 flex items-center text-sm text-amber-400">
                  <Users className="w-4 h-4 mr-1" />
                  5 Templates
                </div>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="feature-card group">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-3">No Learning Curve</h3>
                <p className="text-gray-text leading-relaxed">
                  {`If you can type, you can meme. No Photoshop, no tutorials, no "getting started" guides. Just open and create.`}
                </p>
                <div className="mt-4 flex items-center text-sm text-cyan-400">
                  <Clock className="w-4 h-4 mr-1" />
                  Zero Learning Curve
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-standard">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-text">
              Everything you need to know about SpeechMeme
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "Is SpeechMeme really free?",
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
                answer: "Upload JPG, JPEG, PNG, and WEBP files under 5MB. Export as transparent PNG or static GIF. Static GIF is single-frame only.",
                icon: "📁"
              },
              {
                question: "Can I use this for commercial purposes?",
                answer: "Commercial use depends on the rights you hold. You are responsible for ensuring you have the necessary rights to uploaded images, text, and any third-party characters, brands, or other materials.",
                icon: "💼"
              },
              {
                question: "Is my data safe?",
                answer: "Your uploaded images and speech-bubble text are processed locally in your browser and are not uploaded to or stored on SpeechMeme servers. Analytics, advertising, cookies, and similar identifiers may still be processed as described in our Privacy Policy.",
                icon: "🔒"
              },
              {
                question: "Can I save my memes for later?",
                answer: "Download your creation anytime. On desktop, copying to clipboard is instant—no saving needed unless you want to keep it.",
                icon: "💾"
              },
              {
                question: "Will you add more bubble styles?",
                answer: "We're always improving! New styles roll out based on what meme creators actually use and request.",
                icon: "🎨"
              },
              {
                question: "Can I export GIFs or animated images?",
                answer: "Yes, you can export a static GIF. It is single-frame only, which makes it useful for Discord saving, favorites, and quick chat reuse. Multi-frame animated GIF editing is not supported.",
                icon: "🎞️"
              }
            ].map((faq, index) => (
              <div key={index} className="card-primary group cursor-pointer p-6">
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-prominent" style={{ background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)' }}>
        <div className="container-site max-w-4xl text-center">
          <div className="card-primary p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-primary icon-glow" />
            </div>
            <h2 className="text-3xl font-bold gradient-text mb-4">
              Ready to Create Amazing Memes?
            </h2>
            <p className="text-lg text-gray-text mb-8">
              Join thousands of users creating memes every day with SpeechMeme
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/editor" className="btn-primary text-lg px-8 py-4">
                <MessageCircle className="w-5 h-5" />
                Start Creating Now
              </Link>
              <Link href="/examples" className="btn-secondary text-lg px-8 py-4">
                View Examples
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </ToastProvider>
  )
}
