import './style.css';
import Link from 'next/link';
export const metadata = { title: 'Pratik Pillai — Films', description: 'Mumbai-based cinematographer, editor and AI filmmaker. Available across India.' };
export default function Layout({ children }) {
  return <html lang="en"><body><header><Link className="brand" href="/">pp<span>.</span></Link><nav><Link href="/#work">Work</Link><Link href="/#about">About</Link><Link href="/#contact">Contact</Link></nav></header>{children}</body></html>;
}
