import React from "react";
import { reviews, users, jobs } from "../data";

export const ReviewsPage: React.FC = () => {
  return (
    <div className="space-y-6 p-4">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-brand-DEFAULT">Reviews & Ratings</h1>
          <p className="text-xs text-brand-green max-w-xl">
            Mutual rating system where both clients and professionals can rate each other after
            project completion.
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-green px-3 py-1.5 text-xs font-medium text-white shadow-sm">
          Leave Review (Mock)
        </button>
      </header>

      <section className="grid gap-4 md:grid-cols-[1.6fr,1.2fr]">
        <div className="rounded-xl border border-sky-200 bg-white p-4 space-y-3 shadow-sm">
          {reviews.map((review) => {
            const from = users.find((u) => u.id === review.fromUserId);
            const to = users.find((u) => u.id === review.toUserId);
            const job = jobs.find((j) => j.id === review.jobId);

            return (
              <div
                key={review.id}
                className="rounded-lg border border-sky-100 bg-brand-soft px-3 py-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-brand-green">
                      {from?.name}{" "}
                      <span className="font-normal text-[11px] text-brand-green/80">
                        rated {to?.name}
                      </span>
                    </div>
                    {job && (
                      <div className="text-[11px] text-brand-green/80">
                        For job: <span className="font-medium text-brand-green">{job.title}</span>
                      </div>
                    )}
                  </div>
                  <div className="inline-flex items-center gap-0.5 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-amber-500 border border-amber-100">
                    <span>★</span>
                    <span>{review.rating.toFixed(1)}</span>
                  </div>
                </div>
                <p className="mt-1 text-[11px] text-brand-green">{review.comment}</p>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">
              Reputation & Feedback Management
            </h2>
            <ul className="list-disc pl-4 text-[11px] text-brand-green space-y-1">
              <li>Average ratings influence search ranking of professionals and clients.</li>
              <li>Admins can review and moderate abusive feedback.</li>
              <li>Users can respond to reviews for clarification.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-sky-200 bg-brand-soft p-3">
            <div className="text-[11px] font-semibold text-brand-DEFAULT mb-1">
              This page covers:
            </div>
            <ul className="list-disc pl-4 text-[11px] text-brand-green space-y-1">
              <li>Two-way rating system (client ↔ professional).</li>
              <li>Text feedback for qualitative evaluation.</li>
              <li>Admin oversight for dispute and abuse handling.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};


