export default function Footer() {
  const links = [
    { label: "給初次來店的您", href: "https://silk-beauty.shop/" },
    { label: "施術案例與顧客評價", href: "https://silk-beauty.shop/customer/" },
    { label: "選單・費用", href: "https://silk-beauty.shop/d/" },
    { label: "預約・聯絡我們", href: "https://silk-beauty.shop/reservation/" },
    { label: "部落格", href: "https://silk-beauty.shop/blog/" },
    { label: "徵才資訊", href: "https://silk-beauty.shop/recruit/" },
    { label: "線上商店", href: "https://hair-desiners-silk.square.site/", external: true },
  ];

  return (
    <footer id="footer" className="bg-[#2a2a2a] text-white py-12 text-sm text-center md:text-left mt-auto">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 border-b border-gray-700 pb-8 mb-8">
          {/* Brand & Copyright */}
          <div className="flex flex-col items-center md:items-start space-y-4 shrink-0">
            <a href="/" className="inline-block bg-white p-2 rounded">
              <img
                src="https://silk-beauty.shop/wp-content/uploads/2023/09/メインロゴ使用　　　ＳＩＬＫ.jpeg"
                alt="SILK"
                className="h-8 w-auto mix-blend-multiply"
              />
            </a>
            <p className="text-gray-400 font-medium tracking-wide">
              &copy; SILK.
            </p>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-4 text-gray-300">
            {links.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : "_self"}
                  rel={link.external ? "noopener noreferrer" : ""}
                  className="hover:text-gold transition-colors duration-300 whitespace-nowrap inline-flex items-center"
                >
                  {link.label}
                  {link.external && (
                    <svg className="w-3 h-3 ml-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
