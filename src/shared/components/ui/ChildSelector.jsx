import { useState } from 'react';
import useParent from '@shared/hooks/useParent';
import useAuth from '@shared/hooks/useAuth';
import { Users, Link2, Plus, Check, Loader2 } from 'lucide-react';

export default function ChildSelector() {
  const { user } = useAuth();
  const { students, activeStudent, selectChild, linkChild } = useParent();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isLinking, setIsLinking] = useState(false);

  if (!user || user.role !== 'parent') return null;

  const handleLink = async (e) => {
    e.preventDefault();
    if (!email) return;
    setIsLinking(true);
    try {
      const child = await linkChild(email);
      alert(`Successfully linked ${child.name}!`);
      setEmail('');
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to link child account.');
    } finally {
      setIsLinking(false);
    }
  };

  return (
    <div className="relative font-cantarell">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-4 py-2 border border-blue-200 bg-white hover:bg-blue-50 text-blue-700 text-sm font-semibold rounded-xl transition-all shadow-sm shrink-0"
      >
        <Users className="w-4 h-4" />
        <span>{activeStudent ? `Child: ${activeStudent.name}` : 'Link Children'}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-slate-100 shadow-xl z-50 p-4 space-y-4">
          <div className="border-b border-slate-50 pb-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Linked Students</h4>
          </div>

          {students.length === 0 ? (
            <p className="text-xs text-slate-400">No children linked to your parent account yet.</p>
          ) : (
            <div className="space-y-1 max-h-40 overflow-y-auto">
              {students.map((student) => (
                <button
                  key={student._id}
                  onClick={() => {
                    selectChild(student);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-2 rounded-xl text-left text-sm hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                      {student.name.charAt(0)}
                    </div>
                    <span className="font-medium text-slate-700 truncate">{student.name}</span>
                  </div>
                  {activeStudent?._id === student._id && (
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-slate-50 pt-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Link Another Child</h4>
            <form onSubmit={handleLink} className="flex gap-2">
              <input 
                type="email" 
                required
                placeholder="child@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
              <button 
                type="submit"
                disabled={isLinking}
                className="p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-sm disabled:opacity-50 flex items-center justify-center shrink-0"
              >
                {isLinking ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
