export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((v) => (
        <code key={v}>{v}</code>
      ))}
    </div>
  )
}
export default function Section({ id, n, title, children, action }) {
  return (
    <section id={id}>
      <div className="between heading">
        <h2>
          <small>{n} /</small>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}
