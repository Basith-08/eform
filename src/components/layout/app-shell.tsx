import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { useState, useRef, useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

import { NavbarLogo } from './logo'
import { useAuthStore } from '../../store/auth-store'

const adminLinks = [{ label: 'Dashboard', to: '/admin/employees' }]
const userLinks = [{ label: 'Dashboard', to: '/user/dashboard' }]

export function AppShell() {
  const navigate = useNavigate()
  const { user, clearAuth } = useAuthStore()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const links = user?.role === 'admin' ? adminLinks : userLinks
  const displayName = user?.fullName?.toUpperCase() ?? 'Administrator'
  const headerLabel = user?.role === 'admin' ? 'Administrator' : displayName

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      {/* Top Navbar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4">
          {/* Left: Logo + Nav Links */}
          <div className="flex items-center gap-6">
            <NavbarLogo />

            {/* Nav links */}
            <nav className="flex items-center gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `relative px-1 pb-1 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-slate-800 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-brand'
                        : 'text-slate-500 hover:text-slate-800'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Right: User dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              id="user-dropdown-btn"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none"
            >
              {headerLabel}
              <ChevronDownIcon className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full z-50 mt-1 w-48 rounded-xl border border-slate-200 bg-white py-1 shadow-lg">
                {user?.role === 'user' && (
                  <>
                    <button
                      className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                      onClick={() => { navigate('/user/profile'); setDropdownOpen(false) }}
                    >
                      Profil Saya
                    </button>
                    <button
                      className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                      onClick={() => { navigate('/user/profile/edit'); setDropdownOpen(false) }}
                    >
                      Edit Data
                    </button>
                    <button
                      className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                      onClick={() => { navigate('/user/change-password'); setDropdownOpen(false) }}
                    >
                      Ubah Password
                    </button>
                    <div className="my-1 border-t border-slate-100" />
                  </>
                )}
                <button
                  id="logout-btn"
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  onClick={() => {
                    clearAuth()
                    navigate('/login', { replace: true })
                    setDropdownOpen(false)
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Page heading bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <h1 className="text-base font-semibold text-slate-900">Dashboard</h1>
        </div>
      </div>

      {/* Page content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
