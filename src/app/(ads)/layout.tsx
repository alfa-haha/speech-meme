import '../globals.css'
import SiteDocument, { siteMetadata } from '@/components/layout/SiteDocument'

export const metadata = siteMetadata

export default function AdsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument adsenseClient={process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? ''}>
      {children}
    </SiteDocument>
  )
}
