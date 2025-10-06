// components/Navbar.jsx
export default function Navbar({ logo, links, theme }) {
  return (
    <nav
      className="flex justify-between items-center p-6"
      style={{ backgroundColor: theme.primaryColor, color: theme.textColor }}
    >
      <div className="font-bold text-xl">{logo}</div>
      <div className="space-x-6">
        {links.map((link, i) => (
          <a key={i} href={link.href} className="hover:underline">
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
