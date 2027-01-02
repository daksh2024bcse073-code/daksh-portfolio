// Lightweight portfolio card. Avoid per-pointer-event layout reads on every card.
export default function Card({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`spotlight relative ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
