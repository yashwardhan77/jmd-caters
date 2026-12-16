"use client";

import { useState } from "react";
import { changePassword } from "@/lib/actions/auth";
import { useAdmin } from "@/components/admin/AdminShell";
import { KeyRound, CheckCircle2 } from "lucide-react";

const inputClass =
  "w-full bg-[#140303] border border-white/20 rounded-xl p-2.5 text-white focus:border-[#C9A84C] focus:outline-none";

export default function AdminAccountPage() {
  const admin = useAdmin();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirmNext, setConfirmNext] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setDone(false);
    if (next !== confirmNext) {
      setError("The two new passwords do not match.");
      return;
    }
    setSaving(true);
    const result = await changePassword(current, next);
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setCurrent("");
    setNext("");
    setConfirmNext("");
    setDone(true);
  };

  return (
    <div className="space-y-6 max-w-xl">
      <div className="pb-4 border-b border-white/10">
        <span className="text-[10px] uppercase font-bold text-[#E7C970] tracking-wider">My Account</span>
        <h1 className="font-royal text-2xl sm:text-3xl font-bold text-[#F5E6B3]">{admin.fullName}</h1>
        <p className="text-xs text-white/60 mt-1">{admin.email}</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-[#240808] border border-[#C9A84C]/30 space-y-4 text-xs">
        <h2 className="font-royal text-lg font-bold text-[#F5E6B3] flex items-center gap-2 border-b border-white/10 pb-3">
          <KeyRound className="w-4 h-4 text-[#C9A84C]" />
          <span>Change Password</span>
        </h2>

        {error && <div className="p-3 rounded-lg bg-red-900/60 border border-red-500/50 text-red-200">{error}</div>}
        {done && (
          <div className="p-3 rounded-lg bg-emerald-950 border border-emerald-500 text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Password changed. Use the new password next time you sign in.
          </div>
        )}

        <div>
          <label className="block uppercase font-bold text-[#C9A84C] mb-1">Current Password</label>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block uppercase font-bold text-[#C9A84C] mb-1">New Password (at least 10 characters)</label>
          <input
            type="password"
            required
            minLength={10}
            autoComplete="new-password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className="block uppercase font-bold text-[#C9A84C] mb-1">Repeat New Password</label>
          <input
            type="password"
            required
            minLength={10}
            autoComplete="new-password"
            value={confirmNext}
            onChange={(e) => setConfirmNext(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A84C] to-[#E7C970] text-[#240808] font-bold uppercase tracking-wider shadow disabled:opacity-60"
          >
            {saving ? "Saving..." : "Change Password"}
          </button>
        </div>
      </form>
    </div>
  );
}
