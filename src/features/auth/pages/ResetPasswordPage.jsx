import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AuthLayout from '@shared/layouts/AuthLayout'
import useAuth from '@shared/hooks/useAuth'
import InputForm from '@shared/components/ui/InputForm'

const schema = z.object({
  password:        z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export default function ResetPasswordPage() {
  // Note: You will need to add a `resetPassword` function to your useAuthStore
  const { resetPassword } = useAuth()
  const [searchParams] = useSearchParams()
  const [serverError, setServerError] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  // Grab the reset token from the URL (e.g., /password-reset?token=xyz)
  const token = searchParams.get('token')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    if (!token) {
      setServerError('Invalid or missing reset token.')
      return
    }

    setServerError('')
    try {
      // Await your store action (e.g., await resetPassword(token, data.password))
      if (resetPassword) await resetPassword(token, data.password)
      setIsSuccess(true)
    } catch (err) {
      setServerError(err.response?.data?.detail || err.response?.data?.error || 'Failed to reset password. The link may have expired.')
    }
  }

  if (isSuccess) {
    return (
      <AuthLayout>
        <div className="text-center">
          <span className="text-6xl block mb-4">✅</span>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Password reset</h2>
          <p className="text-slate-500 text-sm mb-6">
            Your password has been successfully reset. You can now log in with your new password.
          </p>
          <Link 
            to="/login" 
            className="w-full inline-block py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition-colors"
          >
            Continue to Sign in
          </Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <h2 className="text-2xl font-bold text-slate-800 mb-1">Set new password</h2>
      <p className="text-slate-500 text-sm mb-7">Must be at least 8 characters.</p>

      {serverError && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <InputForm 
          label="New Password" 
          type="password" 
          registration={register('password')} 
          error={errors.password?.message} 
          required 
        />
        <InputForm 
          label="Confirm new password" 
          type="password" 
          registration={register('confirmPassword')} 
          error={errors.confirmPassword?.message} 
          required 
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? 'Resetting password…' : 'Reset password'}
        </button>
      </form>
    </AuthLayout>
  )
}