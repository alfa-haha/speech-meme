import '../globals.css'
import SiteDocument, { siteMetadata } from '@/components/layout/SiteDocument'
import { getAdSenseClient, isAdSenseEnabled } from '@/lib/config/ads'

export const metadata = siteMetadata

export default function AdsLayout({ children }: { children: React.ReactNode }) {
  const adsEnabled = isAdSenseEnabled()

  return (
    <SiteDocument
      adsenseClient={adsEnabled ? getAdSenseClient() : ''}
      enableConsentMessage={adsEnabled}
    >
      {children}
    </SiteDocument>
  )
}
