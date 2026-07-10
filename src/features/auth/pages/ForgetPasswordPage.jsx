import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AuthLayout from '@shared/layouts/AuthLayout'
import useAuth from '@shared/hooks/useAuth'
import InputForm from '@shared/components/ui/InputForm'

const schema = z.object({
  schoolCode: z.string().min(1, 'School code is required'),
  email:      z.string().email('Enter a valid email'),
})

export default function ForgetPasswordPage() {
  // Note: You will need to add a `forgotPassword` function to your useAuthStore
  const { forgotPassword } = useAuth()
  const [serverError, setServerError] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setServerError('')
    try {
      // Temporarily set tenant for the Axios interceptor
      localStorage.setItem('tenant_id', data.schoolCode)
      
      // Await your store action (e.g., await forgotPassword(data.email))
      if (forgotPassword) await forgotPassword(data.email)
      
      setIsSuccess(true)
    } catch (err) {
      setServerError(err.response?.data?.detail || err.response?.data?.error || 'Failed to send reset link. Please try again.')
    } finally {
      // Clean up the temporary tenant ID if they haven't actually logged in
      localStorage.removeItem('tenant_id')
    }
  }

  if (isSuccess) {
    return (
      <AuthLayout>
        <div className="text-center">
          <span className="text-6xl block mb-4">📧</span>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Check your email</h2>
          <p className="text-slate-500 text-sm mb-6">
            We've sent a password reset link to your email address.
          </p>
          <Link 
            to="/login" 
            className="w-full inline-block py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors"
          >
            Back to Sign in
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-slate-800 mb-1">Forgot password?</h2>
      <p className="text-slate-500 text-sm mb-7">No worries, we'll send you reset instructions.</p>

      {serverError && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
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

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? 'Sending instructions…' : 'Reset password'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Remember your password?{' '}
        <Link to="/login" className="text-purple-600 font-semibold hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  )
}