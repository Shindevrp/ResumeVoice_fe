import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'
import { BrandMark } from '../components/BrandMark'
import { api } from '../lib/api'
import { isAuthenticated, saveSession } from '../lib/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('guru123@gmail.com')
  const [password, setPassword] = useState('Guru@123')
  const [showPassword, setShowPassword] = useState(false)


  const login = useMutation({
    mutationFn: () => api.login(email, password),
    onSuccess: ({ accessToken, user }) => {
      saveSession(accessToken, user)
      navigate('/chat', { replace: true })
    },
  })

  if (isAuthenticated()) return <Navigate to="/chat" replace />

  return (
    <main className="noise flex min-h-screen bg-paper p-3 sm:p-5">
      <section className="relative hidden w-[46%] max-w-[680px] overflow-hidden rounded-[28px] bg-sage p-12 text-white lg:flex lg:flex-col">
        <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
        <BrandMark light />
        <div className="relative my-auto max-w-lg">
          <div className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            <span className="h-px w-8 bg-white/40" /> Your thinking space
          </div>
          <h1 className="font-display text-[clamp(2.6rem,4.2vw,4.7rem)] font-semibold leading-[1.04] tracking-[-0.055em]">
            Ideas become<br /><span className="font-medium text-[#cdddcf]">clearer here.</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-8 text-white/70">
            A calm, focused space to explore questions, shape thoughts, and make progress with AI.
          </p>
        </div>
        <div className="flex items-end justify-between border-t border-white/15 pt-6 text-sm text-white/55">
          <p>Private by design.<br />Made for focused work.</p>
          <div className="flex -space-x-2">
            {['#d7b49e', '#a8bdad', '#c6b6d5'].map((color) => <span key={color} className="h-8 w-8 rounded-full border-2 border-sage" style={{ background: color }} />)}
          </div>
        </div>
      </section>

      <section className="flex flex-1 items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-[430px]">
          <div className="mb-12 lg:hidden"><BrandMark /></div>
          <p className="mb-2 text-sm font-semibold text-sage">WELCOME BACK</p>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.045em] text-ink">Continue your work</h2>
          <p className="mt-3 text-[15px] text-neutral-500">Sign in to pick up where you left off.</p>

          <form className="mt-10 space-y-5" onSubmit={(event) => { event.preventDefault(); login.mutate() }}>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-neutral-700">Email address</span>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-400" />
                <input className="h-13 w-full rounded-xl border border-neutral-200 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-sage focus:ring-4 focus:ring-sage/10" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
              </div>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-neutral-700">Password</span>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-400" />
                <input className="h-13 w-full rounded-xl border border-neutral-200 bg-white py-3.5 pl-11 pr-12 outline-none transition focus:border-sage focus:ring-4 focus:ring-sage/10" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700" onClick={() => setShowPassword((value) => !value)} aria-label="Toggle password visibility">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
            {login.error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{login.error.message}</p>}
            <button type="submit" disabled={login.isPending} className="group flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3.5 font-semibold text-white transition hover:bg-sage disabled:cursor-wait disabled:opacity-70">
              {login.isPending ? 'Signing in…' : 'Sign in'}
              {!login.isPending && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
            </button>
          </form>
          <div className="mt-8 rounded-xl border border-neutral-200 bg-white/70 px-4 py-3 text-center text-xs text-neutral-500">
            Demo account is filled in for you
          </div>
        </div>
      </section>
    </main>
  )
}
