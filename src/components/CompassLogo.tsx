interface CompassLogoProps {
  size?: number
  className?: string
}

// The app's own logo mark (assets/images/app_logo_mark.png in the app repo),
// the same picture the app shows next to THE PROTOCOL. Don't redraw it.
export function CompassLogo({ size = 28, className = "" }: CompassLogoProps) {
  return (
    <img
      src="/logo-mark.png"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={`inline-block ${className}`}
      draggable={false}
    />
  )
}
