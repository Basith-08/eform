type BrandMarkProps = {
  className?: string
}

export function BrandMark({ className = 'h-8 w-8' }: BrandMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14 4.75h13.5L36 13.25v29.5H14a3 3 0 0 1-3-3v-32a3 3 0 0 1 3-3Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
      <path d="M27.5 4.75v9H36" stroke="currentColor" strokeLinejoin="round" strokeWidth="2.4" />
      <path d="M18.5 22h13M18.5 27.5h13" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" />
      <path d="m18.5 34 3.5 3.5 8-8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.8" />
    </svg>
  )
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`flex flex-shrink-0 items-center justify-center rounded-xl bg-brand text-white shadow-md ${compact ? 'h-10 w-10' : 'h-[72px] w-[72px]'}`}
      >
        <BrandMark className={compact ? 'h-6 w-6' : 'h-10 w-10'} />
      </div>
      {!compact && (
        <div>
          <div className="text-2xl font-black leading-none tracking-tight text-slate-900">E-Form</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Employee Management</div>
        </div>
      )}
    </div>
  )
}

export function NavbarLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand text-white">
        <BrandMark className="h-6 w-6" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-black tracking-tight text-slate-900">E-Form</span>
        <span className="text-[8px] uppercase tracking-[0.16em] text-slate-500">Employee Management</span>
      </div>
    </div>
  )
}
