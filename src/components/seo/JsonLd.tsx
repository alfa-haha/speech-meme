type JsonLdObject = Record<string, unknown>
type JsonLdProps = {
  data: JsonLdObject | JsonLdObject[]
  id?: string
}

export default function JsonLd({ data, id }: JsonLdProps) {
  const json = JSON.stringify(data)
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
      {...(id ? { id } : {})}
    />
  )
}
