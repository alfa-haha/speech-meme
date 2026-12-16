import '../globals.css'
import SiteDocument, { siteMetadata } from '@/components/layout/SiteDocument'
import { isAdSenseEnabled } from '@/lib/config/ads'

export const metadata = siteMetadata

export default function NoAdsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument
      enableTracking={false}
      enableConsentMessage={isAdSenseEnabled()}
    >
      {children}
    </SiteDocument>
  )
}
