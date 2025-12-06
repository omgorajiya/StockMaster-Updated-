'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { authService } from '@/lib/auth';
import {
  LayoutDashboard,
  Package,
  Receipt,
  Truck,
  ArrowLeftRight,
  Sliders,
  History,
  Settings,
  ClipboardList,
  User,
  LogOut,
  Menu,
  X,
  RotateCcw,
  GitMerge,
  Plug,
  ShieldCheck,
  Boxes,
} from 'lucide-react';
import NotificationBell from './NotificationBell';
import { ThemeToggle } from './ThemeToggle';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false); // Start closed on mobile
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
        setMobileMenuOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLogout = async () => {
    await authService.logout();
    router.push('/login');
  };

  // Helper function to check if a route is active (handles nested routes)
  const isRouteActive = (href: string, currentPath: string) => {
    if (href === '/dashboard') {
      return currentPath === '/dashboard' || currentPath === '/';
    }
    if (href === '/settings') {
      // Settings is active for /settings and /settings/integrations
      return currentPath === '/settings' || currentPath.startsWith('/settings/');
    }
    // For other routes, check if pathname starts with href
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { href: '/products', label: 'Products', icon: Package },
    { href: '/receipts', label: 'Receipts', icon: Receipt },
    { href: '/deliveries', label: 'Deliveries', icon: Truck },
    { href: '/transfers', label: 'Transfers', icon: ArrowLeftRight },
    { href: '/adjustments', label: 'Adjustments', icon: Sliders },
    { href: '/cycle-counts', label: 'Cycle Counts', icon: ClipboardList },
    { href: '/returns', label: 'Returns', icon: RotateCcw },
    { href: '/pick-waves', label: 'Pick Waves', icon: GitMerge },
    { href: '/suppliers', label: 'Suppliers', icon: Package },
    { href: '/storage', label: 'Storage', icon: Boxes },
    { href: '/analytics', label: 'Analytics', icon: LayoutDashboard },
    { href: '/history', label: 'Move History', icon: History },
    { href: '/audit-log', label: 'Audit Log', icon: ShieldCheck },
    { href: '/settings', label: 'Settings', icon: Settings },
  ];

  // Close mobile menu when route changes
  const handleLinkClick = (e: React.MouseEvent) => {
    // Prevent any default behavior that might cause refresh
    e.preventDefault();
    if (isMobile) {
      setMobileMenuOpen(false);
    }
    // Let Next.js Link handle the navigation
    return true;
  };

  return (
    <div className="flex h-screen bg-gray-100 text-gray-900 dark:bg-slate-950 dark:text-gray-100 overflow-hidden">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${
          sidebarOpen ? 'lg:w-64' : 'lg:w-16'
        } fixed lg:static inset-y-0 left-0 z-50 bg-white dark:bg-gray-900 shadow-lg transition-all duration-300 flex flex-col border-r border-gray-100 dark:border-gray-800 w-64`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
          {sidebarOpen || isMobile ? (
            <Link 
              href="/dashboard"
              prefetch={true}
              className="text-xl font-bold text-primary-600 dark:text-primary-300 hover:text-primary-700 dark:hover:text-primary-200 transition-colors cursor-pointer"
            >
              StockMaster
            </Link>
          ) : (
            <Link 
              href="/dashboard"
              prefetch={true}
              className="flex items-center justify-center w-8 h-8"
            >
              <LayoutDashboard className="text-primary-600 dark:text-primary-300" size={24} />
            </Link>
          )}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (isMobile) {
                  setMobileMenuOpen(false);
                } else {
                  setSidebarOpen(!sidebarOpen);
                }
              }}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hover:scale-105 active:scale-95 hidden lg:block"
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 lg:hidden"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              
              // Check if route is active (handles nested routes)
              const isActive = item.exact 
                ? pathname === item.href || (item.href === '/dashboard' && pathname === '/')
                : isRouteActive(item.href, pathname);
              
              if (!IconComponent) return null;
              
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      if (isMobile) {
                        setMobileMenuOpen(false);
                      }
                    }}
                    prefetch={true}
                    className={`group flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-100 text-primary-700 shadow-sm ring-1 ring-primary-200 dark:bg-primary-900/40 dark:text-primary-200 dark:ring-primary-700'
                        : 'text-gray-700 hover:bg-primary-50 hover:text-primary-700 hover:shadow-sm dark:text-gray-300 dark:hover:bg-primary-900/40 dark:hover:text-primary-200'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <IconComponent
                      size={20}
                      className={`transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? 'text-primary-700 dark:text-primary-200' : ''
                      }`}
                      aria-hidden="true"
                    />
                    {(sidebarOpen || isMobile) && <span className="font-medium">{item.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t space-y-2">
          <Link
            href="/profile"
            onClick={() => {
              if (isMobile) {
                setMobileMenuOpen(false);
              }
            }}
            prefetch={true}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
              pathname === '/profile'
                ? 'bg-primary-100 text-primary-700 shadow-sm ring-1 ring-primary-200 dark:bg-primary-900/40 dark:text-primary-200 dark:ring-primary-700'
                : 'text-gray-700 hover:bg-gray-100 hover:text-primary-600 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-primary-300'
            }`}
          >
            <User size={20} />
            {(sidebarOpen || isMobile) && <span className="font-medium">My Profile</span>}
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 w-full text-left transition-all duration-200 dark:text-gray-200 dark:hover:bg-red-500/20"
            aria-label="Logout"
          >
            <LogOut size={20} />
            {(sidebarOpen || isMobile) && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto w-full lg:w-auto">
        {/* Mobile Header with Menu Button */}
        <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-gray-800 px-4 lg:px-6 py-3 lg:py-4 flex justify-between lg:justify-end items-center gap-2 z-30">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <NotificationBell />
          </div>
        </div>
        <div className="p-4 sm:p-6 bg-gray-50 dark:bg-slate-950 min-h-full">{children}</div>
      </main>
    </div>
  );
}
