import { Outlet } from 'react-router-dom'

import { Logo } from './logo'

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#f1f5f9] px-4 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10">
        <Logo />

        <Outlet />
      </div>
    </div>
  )
}
