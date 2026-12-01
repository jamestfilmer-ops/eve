'use client'
// The per-visit Supabase "wake-up" query was removed: it added a database call to
// every page view. The daily /api/cron/keep-alive job keeps the free project awake.
import { ToastProvider } from './Toast'

export default function Providers({ children }) {
  return (
    <ToastProvider>
      {children}
    </ToastProvider>
  )
}
