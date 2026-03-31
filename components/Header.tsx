import Link from 'next/link';
import { Search, School, Shield } from 'lucide-react';

export function Header() {
  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link href="/" className="brand">
          <span className="brand-mark"><School size={18} /></span>
          <span>
            <strong>DormScope</strong>
            <small>Real dorm discovery starter</small>
          </span>
        </Link>

        <nav className="nav-links">
          <Link href="/search"><Search size={16} /> Search</Link>
          <Link href="/admin"><Shield size={16} /> Admin</Link>
        </nav>
      </div>
    </header>
  );
}
