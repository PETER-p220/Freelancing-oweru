import React from "react";
import { jobs, payments, users } from "../data";

export const AdminPage: React.FC = () => {
  const disputesMock = [
    {
      id: "d1",
      jobTitle: "Interior Design for 4-Bedroom House",
      reason: "Timeline extension requested",
      status: "Under review",
    },
  ];

  return (
    <div className="space-y-6 p-4">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-brand-DEFAULT">Admin Panel</h1>
          <p className="text-xs text-brand-green max-w-xl">
            Central dashboard for managing users, jobs, disputes, payments, and configurable site
            content such as service categories and FAQs.
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-green px-3 py-1.5 text-xs font-medium text-white shadow-sm">
          Admin Login (Mock)
        </button>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-brand-DEFAULT mb-1">Total Users</div>
          <div className="text-2xl font-semibold text-brand-green">{users.length}</div>
          <div className="mt-1 text-[11px] text-brand-green">
            Roles: clients, professionals, store owners, admins.
          </div>
        </div>
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-brand-DEFAULT mb-1">Jobs</div>
          <div className="text-2xl font-semibold text-brand-green">{jobs.length}</div>
          <div className="mt-1 text-[11px] text-brand-green">
            Manage verification, suspension, and deletion.
          </div>
        </div>
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-brand-DEFAULT mb-1">Payments / Escrow</div>
          <div className="text-2xl font-semibold text-brand-green">{payments.length}</div>
          <div className="mt-1 text-[11px] text-brand-green">
            Control release, refunds, and dispute resolutions.
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.5fr,1.3fr]">
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">User Management</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-xs">
              <thead>
                <tr className="border-b border-sky-200 bg-brand-soft text-[11px] text-brand-DEFAULT">
                  <th className="py-2 px-2 text-left font-medium">Name</th>
                  <th className="py-2 px-2 text-left font-medium">Role</th>
                  <th className="py-2 px-2 text-left font-medium">Location</th>
                  <th className="py-2 px-2 text-left font-medium">Rating</th>
                  <th className="py-2 px-2 text-left font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-sky-100">
                    <td className="py-2 px-2 text-brand-green">{user.name}</td>
                    <td className="py-2 px-2 text-brand-green/90 capitalize">{user.role}</td>
                    <td className="py-2 px-2 text-brand-green/90">{user.location}</td>
                    <td className="py-2 px-2 text-brand-green">{user.rating.toFixed(1)}</td>
                    <td className="py-2 px-2">
                      <div className="flex flex-wrap gap-1">
                        <button className="rounded-full border border-emerald-200 px-2 py-0.5 text-[10px] text-emerald-700">
                          Verify
                        </button>
                        <button className="rounded-full border border-amber-200 px-2 py-0.5 text-[10px] text-amber-700">
                          Suspend
                        </button>
                        <button className="rounded-full border border-rose-200 px-2 py-0.5 text-[10px] text-rose-700">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">Dispute Resolution</h2>
            <div className="space-y-2 text-xs text-brand-green">
              {disputesMock.map((d) => (
                <div
                  key={d.id}
                  className="rounded-lg border border-sky-100 bg-brand-soft px-3 py-2"
                >
                  <div className="text-xs font-semibold text-brand-green">{d.jobTitle}</div>
                  <div className="text-[11px] text-brand-green/90">Reason: {d.reason}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-900 border border-amber-200">
                      {d.status}
                    </span>
                    <div className="flex gap-1">
                      <button className="rounded-full border border-emerald-200 px-2 py-0.5 text-[10px] text-emerald-700">
                        Mediate
                      </button>
                      <button className="rounded-full border border-emerald-300 px-2 py-0.5 text-[10px] text-emerald-800">
                        Release Funds
                      </button>
                      <button className="rounded-full border border-rose-200 px-2 py-0.5 text-[10px] text-rose-700">
                        Refund
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-sky-200 bg-brand-soft p-3">
            <div className="text-[11px] font-semibold text-brand-DEFAULT mb-1">
              This page covers:
            </div>
            <ul className="list-disc pl-4 text-[11px] text-brand-green space-y-1">
              <li>Admin dashboard overview.</li>
              <li>User account verification, suspension, and deletion.</li>
              <li>Dispute resolution between clients and professionals.</li>
              <li>Control over financial flows and marketplace safety.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};


