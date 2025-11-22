type MiddlewareContext = {
  request: Request
  next: () => Promise<Response>
}

export async function onRequest({ request, next }: MiddlewareContext) {
  const url = new URL(request.url)

  // Only add X-Robots-Tag for pages requested with a `q` query param
  // to avoid indexing internal search result variants like `/?q=...`.
  if (url.searchParams.has('q')) {
    const res: Response = await next()
    const ct = res.headers.get('content-type') || ''
    if (ct.includes('text/html')) {
      const headers = new Headers(res.headers)
      headers.set('X-Robots-Tag', 'noindex, follow')
      return new Response(res.body, {
        status: res.status,
        statusText: res.statusText,
        headers,
      })
    }
    return res
  }

  return next()
}
