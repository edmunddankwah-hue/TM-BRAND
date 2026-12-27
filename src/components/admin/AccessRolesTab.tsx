import React, { useEffect, useState, useCallback } from 'react';
import { UserPlus, Trash2, ShieldCheck, Crown, Loader2, AlertCircle, Check } from 'lucide-react';
import { useAuth, type RoleAssignmentRecord } from '../../context/AuthContext';

export const AccessRolesTab: React.FC = () => {
  const { isCreator, user, listRoleAssignments, grantAdminRole, revokeAdminRole } = useAuth();
  const [roles, setRoles] = useState<RoleAssignmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [emailInput, setEmailInput] = useState('');
  const [labelInput, setLabelInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmRemoveEmail, setConfirmRemoveEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadRoles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listRoleAssignments();
      setRoles(data);
    } catch (err) {
      setError('Unable to load authorized access list.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [listRoleAssignments]);

  useEffect(() => {
    void loadRoles();
  }, [loadRoles]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await grantAdminRole(emailInput, labelInput);
      const added = emailInput.trim().toLowerCase();
      setEmailInput('');
      setLabelInput('');
      await loadRoles();
      showNotice(`Authorized ${added} as Administrator.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not authorize account.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRevoke = async (email: string) => {
    setError(null);
    setSubmitting(true);
    try {
      await revokeAdminRole(email);
      setConfirmRemoveEmail(null);
      await loadRoles();
      showNotice(`Revoked Administrator access for ${email}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg border border-black/10 shadow-xs space-y-6 font-sans">
      <div className="border-b border-black/10 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
            Access &amp; Roles
          </h2>
          <p className="text-xs text-[#0D0D0D]/70 mt-1">
            Only verified Google accounts listed below with the Creator or Admin role can access this console or modify storefront data.
          </p>
        </div>
        <div className="text-xs font-semibold text-[#004D3A] bg-[#F7F4EE] border border-[#C8A35B55] px-3 py-1.5 rounded shrink-0">
          Your role: {isCreator ? 'Creator' : 'Admin'}
        </div>
      </div>

      {notice && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-[#004D3A] shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {isCreator ? (
        <form onSubmit={handleAddAdmin} className="bg-[#F7F4EE] p-5 rounded-md border border-black/10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#004D3A]">
            <UserPlus className="w-4 h-4 text-[#C8A35B]" />
            <span>Authorize New Administrator</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
            <input
              type="email"
              required
              maxLength={254}
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Google account email (e.g. manager@example.com)"
              className="sm:col-span-6 bg-white border border-black/15 rounded px-3 py-2.5 text-xs focus:outline-none focus:border-[#004D3A]"
            />
            <input
              type="text"
              maxLength={80}
              value={labelInput}
              onChange={(e) => setLabelInput(e.target.value)}
              placeholder="Label (optional, e.g. Store Manager)"
              className="sm:col-span-3 bg-white border border-black/15 rounded px-3 py-2.5 text-xs focus:outline-none focus:border-[#004D3A]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="sm:col-span-3 px-4 py-2.5 bg-[#004D3A] hover:bg-[#083628] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-1.5"
            >
              {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UserPlus className="w-3.5 h-3.5" />}
              <span>Grant Admin</span>
            </button>
          </div>
          <p className="text-[11px] text-[#0D0D0D]/60">
            Granted accounts receive the Admin role (inventory and storefront settings only). Only the Creator can manage roles.
          </p>
        </form>
      ) : (
        <div className="p-4 bg-[#F7F4EE] border border-black/10 rounded-md text-xs text-[#0D0D0D]/75">
          You are signed in as an <strong>Admin</strong>. Only the <strong>Creator</strong> can authorize new administrators or revoke existing access.
        </div>
      )}

      <div className="border border-black/10 rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-8 flex items-center justify-center gap-2 text-xs text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#004D3A]" />
            <span>Loading authorized accounts...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#004D3A] text-white uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="p-3.5">Account Email</th>
                  <th className="p-3.5">Label</th>
                  <th className="p-3.5">Role</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {roles.map((record) => {
                  const isSelf = user?.email?.toLowerCase() === record.email.toLowerCase();
                  const canRemove = isCreator && !record.isBootstrapped && record.role !== 'creator';

                  return (
                    <tr key={record.email} className="hover:bg-black/2 transition-colors">
                      <td className="p-3.5 font-mono text-[#0D0D0D]">
                        {record.email}
                        {isSelf && (
                          <span className="ml-2 text-[10px] font-sans uppercase tracking-wider text-[#004D3A] font-bold">
                            (You)
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 text-slate-600">{record.label || '—'}</td>
                      <td className="p-3.5">
                        {record.role === 'creator' ? (
                          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#8C6D2E] bg-[#F7F0DC] px-2 py-0.5 rounded font-bold">
                            <Crown className="w-3 h-3" />
                            <span>Creator</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#004D3A] bg-emerald-50 px-2 py-0.5 rounded font-bold">
                            <ShieldCheck className="w-3 h-3" />
                            <span>Admin</span>
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 text-right">
                        {canRemove ? (
                          confirmRemoveEmail === record.email ? (
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() => void handleRevoke(record.email)}
                                className="px-2.5 py-1 bg-red-700 hover:bg-red-800 text-white text-[10px] uppercase font-bold rounded"
                              >
                                Confirm Remove
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmRemoveEmail(null)}
                                className="px-2 py-1 border border-black/15 text-[10px] rounded hover:bg-black/5"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmRemoveEmail(record.email)}
                              className="p-1.5 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                              title="Revoke admin access"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )
                        ) : (
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                            Protected
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
