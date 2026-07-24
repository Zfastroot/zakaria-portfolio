export function Button({
  children,
  href,
  icon: Icon,
  type = 'button',
  variant = 'primary',
  ...props
}) {
  const className = `button button--${variant}`

  if (href) {
    return (
      <a className={className} href={href} {...props}>
        <span>{children}</span>
        {Icon ? <Icon aria-hidden="true" size={18} /> : null}
      </a>
    )
  }

  return (
    <button className={className} type={type} {...props}>
      <span>{children}</span>
      {Icon ? <Icon aria-hidden="true" size={18} /> : null}
    </button>
  )
}
