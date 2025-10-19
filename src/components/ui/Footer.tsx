import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-bg/80 border-t border-gray-800 mt-auto">
      <div className="container-site py-8">
        {/* 导航链接 */}
        <div className="flex justify-center">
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

        {/* 版权信息和免责声明 - 移动到底部居中对齐 */}
        <div className="mt-6 pt-6 border-t border-gray-800 text-center space-y-2">
          <p className="text-gray-text text-sm">
            © {currentYear} SpeechMeme.org — Made with ❤️ by creators
          </p>
          <p className="text-gray-text text-xs">
            Please ensure you have the rights to use uploaded images. We are not responsible for user-generated content.
          </p>
        </div>
      </div>
    </footer>
  )
}