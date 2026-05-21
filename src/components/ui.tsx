import React from 'react'
import { C } from '../tokens'

export function KammieLogo({ size = 28 }: { size?: number }) {
  const id = `kg${size}`
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="10" fill={`url(#${id})`} />
      <path d="M11 14c0-2.2 1.8-4 4-4h10c2.2 0 4 1.8 4 4v7c0 2.2-1.8 4-4 4h-3l-4 5v-5h-3c-2.2 0-4-1.8-4-4v-7z" fill="white" />
      <path d="M16 18.5c1.5 2 6.5 2 8 0" stroke="white" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.6" />
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9585f9" /><stop offset="1" stopColor="#7c6ef7" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function Avatar({ name, size = 32, gradient = C.grad }: { name: string; size?: number; gradient?: string }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: size * 0.35, fontWeight: 800, flexShrink: 0 }}>
      {initials}
    </div>
  )
}

export function GlassCard({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ background: C.glass, backdropFilter: 'blur(12px)', border: `1px solid ${C.glassBorder}`, borderRadius: 16, ...style }}>
      {children}
    </div>
  )
}

export function Spinner({ size = 16, color = C.primary }: { size?: number; color?: string }) {
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', border: `2px solid ${color}30`, borderTopColor: color, flexShrink: 0 }} />
  )
}

export function SparklesIcon({ size = 14, color = C.primary }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/>
      <path d="M5 3l.75 2.25L8 6l-2.25.75L5 9l-.75-2.25L2 6l2.25-.75L5 3z" opacity="0.6"/>
    </svg>
  )
}

export function CheckIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
    </svg>
  )
}

export function AppSidebar({ active = 'discover' }: { active?: string }) {
  const items = [
    { id: 'home',      icon: '⊞', label: 'Overview'  },
    { id: 'discover',  icon: '◎', label: 'Discover'  },
    { id: 'outreach',  icon: '↗', label: 'Outreach'  },
    { id: 'relations', icon: '○○', label: 'Contacts' },
    { id: 'settings',  icon: '⚙', label: 'Settings'  },
  ]
  return (
    <div style={{ width: 180, flexShrink: 0, height: '100%', background: 'rgba(255,255,255,0.34)', backdropFilter: 'blur(24px)', borderRight: '1px solid rgba(255,255,255,0.40)', display: 'flex', flexDirection: 'column', padding: '14px 0' }}>
      <div style={{ padding: '0 14px 14px', borderBottom: '1px solid rgba(255,255,255,0.30)', marginBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <KammieLogo size={26} />
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, background: C.grad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Kammie</div>
            <div style={{ fontSize: 8, color: C.fgDim, fontWeight: 600 }}>AI Outreach Engine</div>
          </div>
        </div>
      </div>
      {items.map(item => {
        const isActive = item.id === active
        return (
          <div key={item.id} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 9, padding: '8px 14px', margin: '1px 6px', borderRadius: 9, background: isActive ? `linear-gradient(135deg,${C.primaryDim},rgba(149,133,249,0.07))` : 'transparent' }}>
            {isActive && <div style={{ position: 'absolute', left: -6, top: 5, bottom: 5, width: 3, borderRadius: 2, background: C.grad }} />}
            <div style={{ width: 26, height: 26, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', background: isActive ? C.grad : 'rgba(124,110,247,0.08)', color: isActive ? '#fff' : C.primary, fontSize: 10, fontWeight: 800 }}>{item.icon}</div>
            <span style={{ fontSize: 11, fontWeight: isActive ? 700 : 500, color: isActive ? C.primary : C.fgMid }}>{item.label}</span>
          </div>
        )
      })}
    </div>
  )
}

export function AppTopBar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ height: 48, flexShrink: 0, background: 'rgba(255,255,255,0.60)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.50)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px' }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 800, color: C.fg }}>{title}</div>
        {subtitle && <div style={{ fontSize: 9, color: C.fgDim }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ fontSize: 9, color: C.fgDim, fontWeight: 600 }}>Alex Rivera</div>
        <Avatar name="Alex Rivera" size={26} />
      </div>
    </div>
  )
}

export function AppShell({ active, title, subtitle, children }: { active?: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', background: C.bg, fontFamily: "'Manrope',sans-serif", overflow: 'hidden' }}>
      <AppSidebar active={active} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <AppTopBar title={title} subtitle={subtitle} />
        <div style={{ flex: 1, overflow: 'hidden' }}>{children}</div>
      </div>
    </div>
  )
}
