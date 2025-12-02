import React from "react";
import { bids, jobs, payments, products, stores, users } from "../data";

export const OverviewPage: React.FC = () => {
  const openJobs = jobs.filter((j) => j.status === "open").length;
  const inEscrow = payments.filter((p) => p.status === "in_escrow").length;
  const released = payments.filter((p) => p.status === "released").length;

  return (
    <div className="space-y-6 p-4">
      <section>
        <h1 className="text-xl font-semibold text-brand-DEFAULT mb-1">
          Real Estate Freelance Services Marketplace (Mock)
        </h1>
        <p className="text-sm text-brand-green max-w-3xl">
          This sample project demonstrates the main flows for Oweru Real Estate&apos;s freelance
          services marketplace: user roles, job posting & bidding, messaging, payments with escrow,
          reviews, admin tools, and hardware store/product listings with proximity context.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-brand-DEFAULT mb-1">Users</div>
          <div className="text-2xl font-semibold text-brand-green">{users.length}</div>
          <div className="text-xs text-brand-green mt-1">
            Clients, professionals, store owners and admins.
          </div>
        </div>
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-brand-DEFAULT mb-1">Jobs & Bids</div>
          <div className="text-2xl font-semibold text-brand-green">
            {jobs.length} <span className="text-xs font-normal text-brand-green/80">jobs</span>
          </div>
          <div className="text-xs text-brand-green mt-1">
            {openJobs} open jobs • {bids.length} bids in this mock dataset.
          </div>
        </div>
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium text-brand-DEFAULT mb-1">Payments & Escrow</div>
          <div className="text-2xl font-semibold text-brand-green">{payments.length}</div>
          <div className="text-xs mt-1">
            <span className="text-brand-green">{inEscrow} in escrow</span> •{" "}
            <span className="text-brand-green">{released} released to professionals</span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">Latest Jobs</h2>
          <div className="divide-y divide-sky-100">
            {jobs.map((job) => {
              const client = users.find((u) => u.id === job.clientId);
              return (
                <div key={job.id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-medium text-brand-green">{job.title}</div>
                    <span className="inline-flex rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand-DEFAULT border border-sky-200">
                      {job.status.replace("_", " ")}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-brand-green/90">
                    {job.location} • {job.category}
                  </div>
                  <div className="mt-1 text-xs text-brand-green">
                    Budget: <span className="font-medium text-brand-green">{job.budget}</span> •
                    Timeline: {job.timeline}
                  </div>
                  <div className="mt-1 text-xs text-brand-green/70">
                    Client: {client?.name ?? "Unknown client"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">
            Hardware Stores & Featured Products
          </h2>
          <div className="space-y-3">
            {stores.map((store) => {
              const storeProducts = products.filter((p) => p.storeId === store.id);
              return (
                <div
                  key={store.id}
                  className="rounded-lg border border-sky-100 bg-brand-soft px-3 py-2"
                >
                  <div className="text-sm font-medium text-brand-green">{store.name}</div>
                  <div className="text-xs text-brand-green/90">
                    {store.address} • {store.specialization}
                  </div>
                  <div className="mt-1 text-xs text-brand-green/70">
                    Approx. location: Dar es Salaam ({store.latitude.toFixed(3)}°,{" "}
                    {store.longitude.toFixed(3)}°)
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {storeProducts.slice(0, 2).map((p) => (
                      <span
                        key={p.id}
                        className="inline-flex rounded-full bg-white px-2 py-0.5 text-[11px] text-brand-green border border-sky-200"
                      >
                        {p.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};


