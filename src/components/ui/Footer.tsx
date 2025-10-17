import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-bg/80 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* 版权信息 */}
          <div className="text-center md:text-left">
            <p className="text-gray-text text-sm">
              © {currentYear} SpeechMeme.org — Made with ❤️ by creators
            </p>
            <p className="text-gray-text text-xs mt-1">
              Disclaimer: Only images without text are eligible for gallery display
            </p>
          </div>

          {/* 链接 */}
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="text-gray-text hover:text-light-text text-sm transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-gray-text hover:text-light-text text-sm transition-colors duration-200"
            >
              Terms of Service
            </Link>
            <Link
              href="mailto:contact@speechmeme.org"
              className="text-gray-text hover:text-light-text text-sm transition-colors duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* 免责声明详情 */}
        <div className="mt-6 pt-6 border-t border-gray-800">
          <div className="text-center">
            <p className="text-gray-text text-xs leading-relaxed max-w-3xl mx-auto">
              This tool is for entertainment and educational purposes only. User uploaded images are not stored on our servers; all processing is done locally.
              Please ensure you have the rights to use uploaded images. We are not responsible for user-generated content.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}