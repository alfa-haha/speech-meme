import '../globals.css'
import SiteDocument, { siteMetadata } from '@/components/layout/SiteDocument'

export const metadata = siteMetadata

export default function NoAdsLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument enableTracking={false}>{children}</SiteDocument>
}
