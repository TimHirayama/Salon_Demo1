import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: '給初次來店的您', href: '#' },
    { label: '施術案例與顧客評價', href: '#' },
    { label: '選單・費用', href: '#' },
    { label: '預約・聯絡我們', href: '#' },
    { label: '部落格', href: '#' },
    { label: '徵才資訊', href: '#' },
    { label: '線上商店', href: 'https://hair-desiners-silk.square.site/', external: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img
            src="https://silk-beauty.shop/wp-content/uploads/2023/09/メインロゴ使用　　　ＳＩＬＫ.jpeg"
            alt="SILK"
            className="h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 text-sm">
          {menuItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              target={item.external ? '_blank' : '_self'}
              rel={item.external ? 'noopener noreferrer' : ''}
              className="hover:text-gold transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-600 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <nav className="md:hidden bg-white border-t border-gray-100">
          <ul className="flex flex-col">
            {menuItems.map((item, idx) => (
              <li key={idx} className="border-b border-gray-50">
                <a
                  href={item.href}
                  target={item.external ? '_blank' : '_self'}
                  rel={item.external ? 'noopener noreferrer' : ''}
                  className="block px-4 py-3 text-sm hover:bg-gray-50 hover:text-gold"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
