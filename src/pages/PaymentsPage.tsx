import React from "react";
import { payments, users, jobs } from "../data";

export const PaymentsPage: React.FC = () => {
  return (
    <div className="space-y-6 p-4">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-brand-DEFAULT">Payments, Escrow & Invoicing</h1>
          <p className="text-xs text-brand-green max-w-xl">
            Demonstrates how client payments are held in escrow and released after successful
            completion of real estate projects.
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-green px-3 py-1.5 text-xs font-medium text-white shadow-sm">
          Simulate Payment (Mock)
        </button>
      </header>

      <section className="grid gap-4 md:grid-cols-[1.6fr,1.2fr]">
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-semibold text-brand-DEFAULT">Escrow Transactions</div>
            <div className="text-[11px] text-brand-green/80">
              Total records: {payments.length}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-xs">
              <thead>
                <tr className="border-b border-sky-200 bg-brand-soft text-[11px] text-brand-DEFAULT">
                  <th className="py-2 px-2 text-left font-medium">Job</th>
                  <th className="py-2 px-2 text-left font-medium">Client</th>
                  <th className="py-2 px-2 text-left font-medium">Professional</th>
                  <th className="py-2 px-2 text-left font-medium">Amount</th>
                  <th className="py-2 px-2 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => {
                  const job = jobs.find((j) => j.id === payment.jobId);
                  const client = users.find((u) => u.id === payment.clientId);
                  const professional = users.find((u) => u.id === payment.professionalId);
                  return (
                    <tr key={payment.id} className="border-b border-sky-100">
                      <td className="py-2 px-2 text-brand-green">{job?.title}</td>
                      <td className="py-2 px-2 text-brand-green/90">{client?.name}</td>
                      <td className="py-2 px-2 text-brand-green/90">{professional?.name}</td>
                      <td className="py-2 px-2 text-brand-green font-medium">{payment.amount}</td>
                      <td className="py-2 px-2">
                        <span
                          className={[
                            "inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide",
                            payment.status === "in_escrow" &&
                              "bg-amber-100 text-amber-900 border border-amber-200",
                            payment.status === "released" &&
                              "bg-emerald-100 text-emerald-900 border border-emerald-200",
                            payment.status === "refunded" &&
                              "bg-rose-100 text-rose-900 border border-rose-200",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          {payment.status.replace("_", " ")}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">
              Escrow Flow (Conceptual)
            </h2>
            <ol className="list-decimal pl-4 text-[11px] text-brand-green space-y-1">
              <li>Client funds project budget via integrated payment gateway.</li>
              <li>Funds are locked in escrow until work is completed and approved.</li>
              <li>Upon completion, client confirms and funds are released to professional.</li>
              <li>In case of dispute, admin can hold or refund part/all of the amount.</li>
            </ol>
          </div>

          <div className="rounded-xl border border-sky-200 bg-brand-soft p-3">
            <div className="text-[11px] font-semibold text-brand-DEFAULT mb-1">
              This page covers:
            </div>
            <ul className="list-disc pl-4 text-[11px] text-brand-green space-y-1">
              <li>Payment gateway integration touchpoint.</li>
              <li>Escrow lifecycle states (in escrow, released, refunded).</li>
              <li>Automated invoicing concept per job.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};


