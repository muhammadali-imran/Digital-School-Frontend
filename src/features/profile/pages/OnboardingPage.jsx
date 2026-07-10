import { useState } from 'react';
import api from '@shared/api/axios';
import { useAuth } from '@shared/hooks/useAuth';
import { Upload, FileText, CheckCircle2, User, Phone, BookOpen, ChevronRight, Loader2 } from 'lucide-react';

export default function OnboardingPage() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [documentUrl, setDocumentUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post('/admin/admissions', {
        name: user?.name || 'Applicant User',
        email: user?.email,
        phone,
        notes,
        documents: documentUrl ? [documentUrl] : [],
      });
      setSubmitted(true);
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to submit application.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto space-y-6 pt-10">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-lg p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Application Submitted!</h2>
          <p className="text-slate-500 text-sm">
            Thank you for applying to Horizon Academy. Our admissions committee is reviewing your details and uploaded documents.
          </p>
          <div className="p-4 bg-slate-50 rounded-xl text-left border border-slate-100">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Status</h4>
            <p className="text-slate-800 font-semibold text-sm">⌛ Pending Review</p>
            <p className="text-slate-400 text-xs mt-1">We will notify you by email once your application is processed.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6 pt-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Student Onboarding</h2>
        <p className="text-slate-500 text-sm mt-1">Complete your registration application to enroll in Horizon Academy classes.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-lg overflow-hidden">
        {/* Progress steps */}
        <div className="flex bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400">
          <div className={`flex-1 py-3 text-center border-r border-slate-150 ${step === 1 ? 'text-sky-600 bg-white' : ''}`}>
            1. Contact Details
          </div>
          <div className={`flex-1 py-3 text-center ${step === 2 ? 'text-sky-600 bg-white' : ''}`}>
            2. Academic Background
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    disabled 
                    value={user?.name || ''} 
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Email Address</label>
                <input 
                  type="email" 
                  disabled 
                  value={user?.email || ''} 
                  className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-500 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Contact Phone *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="tel" 
                    required
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg font-medium text-sm transition-colors shadow-sm"
                >
                  Next Step
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Academic Interests & Background *</label>
                <div className="relative">
                  <BookOpen className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <textarea 
                    rows="3"
                    required
                    placeholder="Briefly describe your academic background and which courses you'd like to enroll in..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all resize-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Prior Transcripts Link (Google Drive / Dropbox) *</label>
                <div className="relative">
                  <Upload className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="url" 
                    required
                    placeholder="https://drive.google.com/..."
                    value={documentUrl}
                    onChange={(e) => setDocumentUrl(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-medium text-sm hover:bg-slate-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-lg font-medium text-sm transition-colors shadow-sm disabled:opacity-50"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Submit Application
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
