import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AuthLayout from '@shared/layouts/AuthLayout'
import useAuth from '@shared/hooks/useAuth'
import InputForm from '@shared/components/ui/InputForm'

const schema = z.object({
  code: z.string().length(6, 'Verification code must be exactly 6 digits'),
})

export default function EmailVerificationPage() {
  // Note: You will need to add a `verifyEmail` function to your useAuthStore
  const { verifyEmail } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setServerError('')
    try {
      // Await your store action (e.g., await verifyEmail(data.code))
      if (verifyEmail) await verifyEmail(data.code)
      
      // Navigate to dashboard or a success screen upon verification
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setServerError(err.response?.data?.detail || err.response?.data?.error || 'Invalid verification code. Please try again.')
    }
  }

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-slate-800 mb-1">Verify your email</h2>
      <p className="text-slate-500 text-sm mb-7">
        We sent a 6-digit verification code to your email address. Enter it below to confirm your account.
      </p>

      {serverError && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <InputForm 
          label="Verification Code" 
          placeholder="123456"
          type="text"
          registration={register('code')} 
          error={errors.code?.message} 
          required 
          hint="Check your spam folder if you don't see it."
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? 'Verifying…' : 'Verify Email'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Didn't receive a code?{' '}
        <button 
          type="button" 
          className="text-purple-600 font-semibold hover:underline"
          onClick={() => { /* Trigger resend logic here */ }}
        >
          Resend code
        </button>
      </p>
      
      <div className="mt-4 text-center">
        <Link to="/login" className="text-sm text-slate-400 hover:text-slate-600">
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  )
}