// NOTE: Place your Trackon logo image at:
//   src/assets/trackon-logo.png  (full logo with text)
//   src/assets/trackon-icon.png  (icon only, square)
// These files are referenced below. Replace the placeholders with your actual logo files.

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  iconOnly?: boolean
}

export default function TrackonLogo({ size = 'md', iconOnly = false }: LogoProps) {
  const heights = { sm: 40, md: 52, lg: 68 }
  const iconSizes = { sm: 36, md: 44, lg: 56 }
  const h = heights[size]
  const iconH = iconSizes[size]

  if (iconOnly) {
    return (
      <img
        src="/src/assets/trackon-icon.png"
        alt="Trackon"
        height={iconH}
        width={iconH}
        style={{ height: iconH, width: iconH, objectFit: 'contain' }}
        onError={(e) => {
          // Fallback if image not placed yet
          const el = e.currentTarget
          el.style.display = 'none'
          const fallback = el.nextElementSibling as HTMLElement
          if (fallback) fallback.style.display = 'flex'
        }}
      />
    )
  }

  return (
    <div className="flex items-center" style={{ height: h }}>
      {/* Full logo image — replace src/assets/trackon-logo.png with your logo */}
      <img
        src="/src/assets/trackon-logo.png"
        alt="Trackon Couriers Pvt. Limited"
        style={{ height: h, maxWidth: 220, objectFit: 'contain' }}
        onError={(e) => {
          const el = e.currentTarget
          el.style.display = 'none'
          const fallback = el.nextElementSibling as HTMLElement
          if (fallback) fallback.style.display = 'flex'
        }}
      />
      {/* Fallback shown only when image is missing */}
      <div
        className="items-center gap-2"
        style={{ display: 'none' }}
      >
        <div
          className="rounded-lg flex items-center justify-center bg-trackon-red text-white font-bold"
          style={{ width: iconH, height: iconH, fontSize: iconH * 0.45 }}
        >
          ट
        </div>
        <div className="leading-tight">
          <div
            className="text-trackon-orange font-bold"
            style={{ fontSize: size === 'sm' ? 18 : size === 'md' ? 22 : 28, lineHeight: 1.1 }}
          >
            Trackon
          </div>
          <div
            className="text-trackon-red font-semibold"
            style={{ fontSize: size === 'sm' ? 9 : size === 'md' ? 10 : 12 }}
          >
            Couriers Pvt. Limited
          </div>
        </div>
      </div>
    </div>
  )
}
