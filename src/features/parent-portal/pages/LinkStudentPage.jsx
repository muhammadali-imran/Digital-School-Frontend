import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useParent from '@shared/hooks/useParent'
import { useToast } from '@shared/contexts/NotificationContext'
import PageHeader from '@shared/components/layout/PageHeader'
import Card from '@shared/components/ui/Card'
import InputForm from '@shared/components/ui/InputForm'

export default function LinkStudentPage() {
  const { linkChild } = useParent()
  const toast = useToast()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitting(true)
    try {
      const child = await linkChild(email.trim())
      toast.success(`Linked ${child?.name || 'child'} successfully!`)
      navigate('/parents/children')
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to link child account.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <PageHeader icon="🔗" title="Link a Child" description="Connect a student account to your parent profile." />

      <Card>
        <form onSubmit={handleSubmit} className="space-y-5">
          <InputForm
            label="Student email address"
            type="email"
            placeholder="child@school.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            hint="The student must already have an account on the platform."
            required
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-60 transition-colors"
          >
            {submitting ? 'Linking…' : 'Link child account'}
          </button>
        </form>
      </Card>
    </div>
  )
}
