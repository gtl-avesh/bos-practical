"use client";

import { useState } from "react";
import { useQuery } from "@apollo/client/react";
import Link from "next/link";
import { GET_VEHICLES } from "@/graphql/vehicles";

type Vehicle = {
  id: string;
  manufacturer: string;
  model: string;
  price: number;
  year: number;
  location: string;
};

type VehiclesResponse = {
  vehicles: {
    data: Vehicle[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
};

type VehicleFilter = {
  manufacturer?: string;
  year?: number;
};

export default function VehiclesPage() {
  const [page, setPage] = useState(1);

  // Input state (typing)
  const [manufacturerInput, setManufacturerInput] = useState("");
  const [yearInput, setYearInput] = useState("");

  // Applied filter state (used by query)
  const [filter, setFilter] = useState<VehicleFilter>({});

  const { data, loading, error } = useQuery<VehiclesResponse>(
    GET_VEHICLES,
    {
      variables: {
        page,
        limit: 5,
        filter
      }
    }
  );

  if (loading) return <p className="p-6">Loading vehicles...</p>;
  if (error) return <p className="p-6">Error loading vehicles</p>;

  if (!data) {
    return null;
  }

  //  DESTRUCTURE AFTER GUARD (this fixes the pagination error)
  const {
    vehicles: { data: vehicles, pagination }
  } = data;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Vehicles</h1>

      {/* 🔍 Filters */}
      <div className="flex gap-4 mb-6 items-end">
        <div className="flex flex-col w-full">
          <label className="text-sm mb-1">Manufacturer</label>
          <input
            className="border p-2 rounded"
            placeholder="e.g. Suzuki"
            value={manufacturerInput}
            onChange={(e) => setManufacturerInput(e.target.value)}
          />
        </div>

        <div className="flex flex-col w-32">
          <label className="text-sm mb-1">Year</label>
          <input
            className="border p-2 rounded"
            placeholder="e.g. 2025"
            inputMode="numeric"
            pattern="[0-9]*"
            value={yearInput}
            onChange={(e) => setYearInput(e.target.value)}
          />
        </div>

        <button
          className="px-4 py-2 border rounded"
          onClick={() => {
            setPage(1);
            setFilter({
              manufacturer: manufacturerInput || undefined,
              year: yearInput ? Number(yearInput) : undefined
            });
          }}
        >
          Apply Filters
        </button>
      </div>

      {/* 🚗 Vehicle List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vehicles.map((vehicle) => (
          <Link
            key={vehicle.id}
            href={`/vehicles/${vehicle.id}`}
            className="border rounded p-4 shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <h2 className="font-semibold text-lg">
              {vehicle.manufacturer} {vehicle.model}
            </h2>
            <p>Year: {vehicle.year}</p>
            <p>Price: ₹{vehicle.price}</p>
            <p>Location: {vehicle.location}</p>
          </Link>
        ))}
      </div>

      {/* ⏮ Pagination */}
      <div className="flex justify-between items-center mt-8">
        <button
          className="px-4 py-2 border rounded disabled:opacity-50"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </button>

        <span>
          Page {pagination.page} of {pagination.totalPages}
        </span>

        <button
          className="px-4 py-2 border rounded disabled:opacity-50"
          disabled={page >= pagination.totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
