import { ArrowUp } from 'lucide-react'
export default function Footer() {
  return (
    <footer className="between">
      <small>© {new Date().getFullYear()} Daksh Sharma</small>
      <a href="#home">
        Back to top <ArrowUp />
      </a>
    </footer>
  )
}
