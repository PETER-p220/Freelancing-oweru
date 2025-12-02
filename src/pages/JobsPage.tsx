import React from "react";
import { bids, jobs, users } from "../data";
import { SlateEditor, initialSlateValue } from "../components/SlateEditor";
import { Descendant } from "slate";

export const JobsPage: React.FC = () => {
  const [editorValue, setEditorValue] = React.useState<Descendant[]>(() => {
    // Ensure we always have a valid initial value
    return initialSlateValue || [
      {
        type: "paragraph",
        children: [{ text: "" }],
      },
    ];
  });
  
  // Debug: Log data to verify it's loaded
  React.useEffect(() => {
    console.log("JobsPage - jobs data:", jobs);
    console.log("JobsPage - jobs count:", jobs?.length);
    console.log("JobsPage - bids data:", bids);
  }, []);

  // Ensure we have data
  const jobsList = jobs || [];
  const bidsList = bids || [];
  const usersList = users || [];

  return (
    <div className="space-y-6 p-4">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-brand-DEFAULT">Jobs & Bidding (Mock)</h1>
          <p className="text-xs text-brand-green max-w-xl">
            Demonstrates job posting, search filters, and professional bidding similar to Fiverr but
            tailored for real estate projects.
          </p>
          <p className="text-xs text-emerald-700 mt-1 font-semibold">
            Total Jobs: {jobsList.length} | Total Bids: {bidsList.length}
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-green px-3 py-1.5 text-xs font-medium text-white shadow-sm">
          Post New Job (Mock)
        </button>
      </header>

      <section className="grid gap-4 md:grid-cols-[2fr,1.2fr]">
        <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="text-xs font-medium text-brand-DEFAULT">
              Filters {jobsList.length > 0 && `(${jobsList.length} jobs)`}
            </div>
            <select className="rounded-md border border-sky-200 bg-white px-2 py-1 text-xs text-brand-green">
              <option>All locations</option>
              <option>Dar es Salaam</option>
            </select>
            <select className="rounded-md border border-sky-200 bg-white px-2 py-1 text-xs text-brand-green">
              <option>All categories</option>
              <option>Structural Engineering</option>
              <option>Interior Design</option>
            </select>
            <select className="rounded-md border border-sky-200 bg-white px-2 py-1 text-xs text-brand-green">
              <option>Status: Any</option>
              <option>Open</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div className="divide-y divide-sky-100">
            {jobsList.length > 0 ? (
              jobsList.map((job) => {
                const jobBids = bidsList.filter((b) => b.jobId === job.id);
                const client = usersList.find((u) => u.id === job.clientId);
                return (
                  <div key={job.id} className="py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold text-brand-green">{job.title}</div>
                      <div className="mt-1 text-xs text-brand-green/90">
                        {job.location} • {job.category}
                      </div>
                      <p className="mt-1 text-xs text-brand-green line-clamp-3">
                        {job.description}
                      </p>
                      <div className="mt-1 text-xs text-brand-green">
                        Budget:{" "}
                        <span className="font-medium text-brand-green">{job.budget}</span> •
                        Timeline:{" "}
                        {job.timeline}
                      </div>
                      <div className="mt-1 text-[11px] text-brand-green/70">
                        Client: {client?.name} • {jobBids.length} bids
                      </div>
                    </div>
                    <span className="inline-flex rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-brand-DEFAULT border border-sky-200">
                      {job.status.replace("_", " ")}
                    </span>
                  </div>
                  {jobBids.length > 0 && (
                    <div className="mt-3 rounded-lg bg-brand-soft p-2 border border-sky-100">
                      <div className="text-[11px] font-medium text-brand-DEFAULT mb-1">
                        Latest Bid
                      </div>
                      {jobBids.slice(0, 1).map((bid) => {
                        const prof = users.find((u) => u.id === bid.professionalId);
                        return (
                          <div key={bid.id} className="text-xs text-slate-600">
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <span className="font-medium text-brand-green">
                                  {prof?.name} • {bid.price}
                                </span>{" "}
                                <span className="text-brand-green/80">({bid.timeline})</span>
                              </div>
                              {bid.accepted && (
                                <span className="inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-800">
                                  Accepted
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-brand-green/90 line-clamp-2">
                              {bid.message}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
            ) : (
              <div className="py-6 text-center text-emerald-900 text-sm">
                No jobs available. Click "Post New Job" to create one.
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">
              Create Job Description (Rich Text)
            </h2>
            <p className="text-xs text-brand-green mb-2">
              This uses Slate to capture a structured description that can later support formatting
              and templates.
            </p>
            <SlateEditor
              value={editorValue}
              onChange={setEditorValue}
              placeholder="Describe the scope, deliverables, and site conditions..."
            />
            <button className="mt-3 inline-flex items-center justify-center rounded-lg border border-brand-green/40 bg-brand-green px-3 py-1.5 text-xs font-medium text-white">
              Save Draft (Mock)
            </button>
          </div>

          <div className="rounded-xl border border-sky-200 bg-brand-soft p-3">
            <div className="text-[11px] font-semibold text-brand-DEFAULT mb-1">
              This page covers:
            </div>
            <ul className="list-disc pl-4 text-[11px] text-brand-green space-y-1">
              <li>Job posting with budget, timeline, and location.</li>
              <li>Job search/filtering by category and location.</li>
              <li>Bidding workflow where professionals submit offers.</li>
              <li>Job acceptance shown via accepted bids.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};


