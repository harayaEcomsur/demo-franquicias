"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const NAV = [
  { href: "/", label: "Asistente IA", icon: "💬" },
  { href: "/stock", label: "Stock", icon: "📦" },
  { href: "/pedidos", label: "Pedidos", icon: "🛒" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="nav">
      <div className="nav-brand">
        <span className="nav-logo">🍕</span>
        <div>
          <p className="nav-name">Franquicia Demo</p>
          <p className="nav-sub">Powered by IA</p>
        </div>
      </div>
      <div className="nav-links">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`nav-item ${path === n.href ? "active" : ""}`}
          >
            <span>{n.icon}</span>
            <span>{n.label}</span>
          </Link>
        ))}
      </div>
      <div className="nav-footer">
        <div className="nav-local">
          <span className="nav-dot" />
          Local Centro
        </div>
      </div>
    </nav>
  );
}
