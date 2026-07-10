import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AuthLayout from '@shared/layouts/AuthLayout'
import useAuth from '@shared/hooks/useAuth'
import InputForm from '@shared/components/ui/InputForm'

const schema = z.object({
  schoolCode: z.string().min(1, 'School code is required'), // New Field
  email:      z.string().email('Enter a valid email'),
  password:   z.string().min(6, 'Password must be at least 6 characters'),
})

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState('')

  const from = location.state?.from?.pathname || '/dashboard'

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setServerError('')
    try {
      // 1. Save the tenant identifier for the Axios interceptor
      localStorage.setItem('tenant_id', data.schoolCode)

      // 2. Dispatch login payload
      await login(data.email, data.password)
      navigate(from, { replace: true })
    } catch (err) {
      localStorage.removeItem('tenant_id')
      setServerError(err.response?.data?.detail || err.response?.data?.error || 'Invalid email, password, or school code.')
    }
  }

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-slate-800 mb-1">Welcome back</h2>
      <p className="text-slate-500 text-sm mb-7">Sign in to continue to Learner</p>

      {serverError && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* New School Code Input */}
        <InputForm 
          label="School Code" 
          placeholder="e.g. quantum-academy"
          registration={register('schoolCode')} 
          error={errors.schoolCode?.message} 
          required 
        />
        <InputForm
          label="Email address"
          type="email"
          placeholder="you@school.edu"
          registration={register('email')}
          error={errors.email?.message}
          required
        />
        <InputForm
          label="Password"
          type="password"
          placeholder="••••••••"
          registration={register('password')}
          error={errors.password?.message}
          required
        />

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm text-purple-600 hover:underline">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don't have an account?{' '}
        <Link to="/register" className="text-purple-600 font-semibold hover:underline">
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}