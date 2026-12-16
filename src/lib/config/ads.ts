export function getAdSenseClient(): string {
  return (process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? '').trim()
}

export function isAdSenseEnabled(): boolean {
  return (
    process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true' &&
    getAdSenseClient().length > 0
  )
}
