'use client';

import React, { useEffect, useState } from 'react';
import { User } from '@/lib/types';
import { Users, Shield, Crown } from 'lucide-react';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch('/api/admin/users')
      .then((res) => res.json())
      .then((data) => {
        if (data.users) setUsers(data.users);
      })
      .catch(() => {});
  }, []);

  const handleUpdatePlan = async (userId: string, newPlan: 'free' | 'premium') => {
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, plan: newPlan }),
      });
      const data = await res.json();
      if (data.user) {
        setUsers(users.map((u) => (u.id === userId ? data.user : u)));
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" /> User & Subscription Management
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Manage platform members, assign admin roles, and grant Premium Ad-Free subscriptions.
            </p>
          </div>
          <span className="text-xs text-purple-400 font-bold bg-purple-950/60 border border-purple-800 px-3 py-1 rounded-full">
            {users.length} Registered Accounts
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-950 text-gray-400 uppercase font-bold text-[10px] tracking-wider">
              <tr>
                <th className="p-3">User</th>
                <th className="p-3">Role</th>
                <th className="p-3">Plan</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-800/40 transition-colors">
                  <td className="p-3">
                    <div className="font-bold text-white">{u.name}</div>
                    <div className="text-gray-400 text-[11px]">{u.email}</div>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${u.role === 'admin' ? 'bg-cyan-950 text-cyan-400 border border-cyan-800' : 'bg-gray-800 text-gray-300'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${u.plan === 'premium' ? 'bg-amber-950 text-amber-400 border border-amber-800' : 'bg-gray-800 text-gray-400'}`}>
                      {u.plan}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {u.plan === 'free' ? (
                      <button
                        onClick={() => handleUpdatePlan(u.id, 'premium')}
                        className="bg-amber-500 hover:bg-amber-600 text-black font-bold text-[10px] px-2.5 py-1 rounded-lg transition-colors"
                      >
                        Grant Premium
                      </button>
                    ) : (
                      <button
                        onClick={() => handleUpdatePlan(u.id, 'free')}
                        className="bg-gray-800 hover:bg-gray-700 text-gray-300 text-[10px] px-2.5 py-1 rounded-lg transition-colors"
                      >
                        Revoke Premium
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
