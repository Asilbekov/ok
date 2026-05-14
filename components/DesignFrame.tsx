import Link from 'next/link'

type Hotspot = {
  href: string
  label: string
  left: number
  top: number
  width: number
  height: number
}

type Props = {
  src: string
  width: number
  height: number
  alt: string
  hotspots?: Hotspot[]
  children?: React.ReactNode
  status?: string
}

export function DesignFrame({ src, width, height, alt, hotspots = [], children, status }: Props) {
  return (
    <main className="design-shell">
      <section className="design-stage" style={{ aspectRatio: `${width} / ${height}` }} aria-label={alt}>
        <img className="design-image" src={src} width={width} height={height} alt={alt} />
        {hotspots.map((spot) => (
          <Link
            key={`${spot.href}-${spot.label}`}
            href={spot.href}
            className="hotspot"
            aria-label={spot.label}
            title={spot.label}
            style={{
              left: `${spot.left}%`,
              top: `${spot.top}%`,
              width: `${spot.width}%`,
              height: `${spot.height}%`
            }}
          >
            {spot.label}
          </Link>
        ))}
        {children}
      </section>
      {status ? <aside className="floating-status" aria-live="polite">{status}</aside> : null}
    </main>
  )
}
