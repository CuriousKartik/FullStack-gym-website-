const links = [
  { href: "#about", label: "🏋 About" },
  { href: "#team", label: "👑 Team" },
  { href: "#stats", label: "📊 Stats" },
  { href: "#gallery", label: "🖼 Gallery" },
  { href: "#plans", label: "💳 Plans" },
  { href: "#bmi", label: "⚡ BMI" },
  { href: "#contact", label: "📍 Contact" },
];

export default function Navbar() {
  return (
    <nav>
      <div className="logo">Faran Fitness Zone</div>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
