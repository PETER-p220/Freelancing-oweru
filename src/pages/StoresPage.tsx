import React from "react";
import { products, stores } from "../data";

export const StoresPage: React.FC = () => {
  return (
    <div className="space-y-6 p-4">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-brand-DEFAULT">Hardware Stores & Products</h1>
          <p className="text-xs text-brand-green max-w-xl">
            Demonstrates store registration, product listing, proximity context, and product view
            requests for real estate projects.
          </p>
        </div>
        <button className="inline-flex items-center justify-center rounded-lg bg-brand-green px-3 py-1.5 text-xs font-medium text-white shadow-sm">
          Register Store (Mock)
        </button>
      </header>

      <section className="grid gap-4 md:grid-cols-[1.6fr,1.2fr]">
        <div className="space-y-3">
          {stores.map((store) => {
            const storeProducts = products.filter((p) => p.storeId === store.id);
            return (
              <div
                key={store.id}
                className="rounded-xl border border-sky-200 bg-white p-4 flex flex-col gap-3 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-brand-green">{store.name}</div>
                    <div className="text-xs text-brand-green/90">
                      {store.address} • {store.specialization}
                    </div>
                    <div className="mt-1 text-[11px] text-brand-green/70">
                      Phone: {store.phone} • Approx. coordinates: {store.latitude.toFixed(3)}°,{" "}
                      {store.longitude.toFixed(3)}°
                    </div>
                  </div>
                  <button className="inline-flex items-center justify-center rounded-full border border-sky-200 px-2 py-0.5 text-[11px] font-medium text-brand-DEFAULT bg-sky-50">
                    View on Map (Mock)
                  </button>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  {storeProducts.map((product) => (
                    <div
                      key={product.id}
                      className="rounded-lg border border-sky-100 bg-brand-soft overflow-hidden flex flex-col"
                    >
                      {product.imageUrl && (
                        <div className="h-28 bg-sky-100">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-3 space-y-1">
                        <div className="text-xs font-semibold text-brand-green">
                          {product.name}
                        </div>
                        <div className="text-[11px] text-brand-green/80">
                          {product.type} • {product.location}
                        </div>
                        <div className="text-[11px] font-medium text-brand-green">
                          {product.price}
                        </div>
                        {product.amenities && (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {product.amenities.map((a) => (
                              <span
                                key={a}
                                className="inline-flex rounded-full bg-white px-2 py-0.5 text-[10px] text-brand-green border border-sky-200"
                              >
                                {a}
                              </span>
                            ))}
                          </div>
                        )}
                        <button className="mt-2 w-full inline-flex items-center justify-center rounded-md bg-brand-green px-2 py-1 text-[11px] font-medium text-white">
                          Request Viewing (Mock)
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-sky-200 bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-brand-DEFAULT mb-2">
              Location Proximity Search (Concept)
            </h2>
            <p className="text-xs text-brand-green mb-2">
              In a full implementation, the system would calculate distances between the user&apos;s
              project location and store coordinates and highlight nearby stores.
            </p>
            <div className="space-y-2 text-xs text-brand-green">
              <div className="flex items-center justify-between">
                <span>User location (example): Masaki, Dar es Salaam</span>
                <span className="text-[11px] text-brand-green/80">Lat -6.735°, Lon 39.292°</span>
              </div>
              <div className="rounded-lg bg-brand-soft border border-sky-200 p-2">
                <div className="text-[11px] font-medium text-brand-DEFAULT mb-1">
                  Nearest Stores (Mock)
                </div>
                <ul className="text-[11px] text-brand-green space-y-1">
                  <li>JK Hardware &amp; Supplies – ~4.2km</li>
                  <li>City Build Depot – ~7.5km</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-sky-200 bg-brand-soft p-3">
            <div className="text-[11px] font-semibold text-brand-DEFAULT mb-1">
              This page covers:
            </div>
            <ul className="list-disc pl-4 text-[11px] text-brand-green space-y-1">
              <li>Store registration and profile management.</li>
              <li>Product listing with images, pricing, and amenities.</li>
              <li>Location/proximity-based hardware store discovery.</li>
              <li>Product viewing requests from clients.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};


