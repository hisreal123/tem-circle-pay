import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface LayoutProps {
  children: React.ReactNode;
  navItems: NavItem[];
}

export const Layout: React.FC<LayoutProps> = ({ children, navItems }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const router = useRouter();

  return (
    <div className="flex h-screen bg-dark-950">
      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-screen bg-dark-900 border-r border-primary-500 border-opacity-20
          transition-all duration-300 z-40
          ${sidebarOpen ? 'w-64' : 'w-20'}
          md:static md:w-64
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="px-6 py-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-green rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-white">₡</span>
              </div>
              {sidebarOpen && (
                <h1 className="text-xl font-bold text-primary-400">CirclePay</h1>
              )}
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden md:hidden lg:block text-primary-400 hover:text-primary-300 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = router.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-200
                    ${isActive
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-400 hover:text-primary-400 hover:bg-primary-500 hover:bg-opacity-10'
                    }
                  `}
                >
                  {item.icon && <span className="w-5 h-5 flex-shrink-0">{item.icon}</span>}
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-primary-500 border-opacity-20">
            <div className="text-center text-xs text-gray-500">
              {sidebarOpen && <p>v1.0.0</p>}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
        {/* Top Navigation */}
        <header className="bg-dark-900 border-b border-primary-500 border-opacity-20 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">
              {navItems.find(item => router.pathname === item.href)?.label || 'CirclePay'}
            </h2>
            <div className="flex items-center gap-4">
              {/* Connect Wallet Button */}
              <button className="px-4 py-2 bg-gradient-green text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                Connect Wallet
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};
