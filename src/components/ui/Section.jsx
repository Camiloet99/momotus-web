export default function Section({ children, className = "" }) {
  return <section className={`container-pro ${className}`}>{children}</section>;
}
