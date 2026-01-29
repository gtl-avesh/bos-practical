"use client";

import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
type Vehicle = {
  id: string;
  manufacturer: string;
  model: string;
  fuelType: string;
  transmission: string;
  price: number;
  mileage: number;
  year: number;
  location: string;
  createdAt: string;
};

type GetVehicleResponse = {
  vehicleById: Vehicle | null;
};


const GET_VEHICLE = gql`
  query GetVehicle($id: ID!) {
    vehicleById(id: $id) {
      id
      manufacturer
      model
      fuelType
      transmission
      price
      mileage
      year
      location
      createdAt
    }
  }
`;

export default function VehicleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data, loading, error } = useQuery<GetVehicleResponse>(
    GET_VEHICLE,
    {
      variables: { id }
    }
  );

  if (loading) return <p className="p-6">Loading vehicle...</p>;
  if (error) return <p className="p-6">Failed to load vehicle</p>;
  if (!data?.vehicleById)
    return <p className="p-6">Vehicle not found</p>;

  const v = data.vehicleById;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* 🔙 Back */}
      <button
        onClick={() => router.back()}
        className="mb-4 text-sm underline"
      >
        ← Back to list
      </button>

      {/* 🚗 Title */}
      <h1 className="text-2xl font-bold mb-4">
        {v.manufacturer} {v.model}
      </h1>

      {/* 📋 Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border rounded p-4">
        <Detail label="Fuel Type" value={v.fuelType} />
        <Detail label="Transmission" value={v.transmission} />
        <Detail label="Year" value={v.year} />
        <Detail label="Mileage" value={`${v.mileage} km`} />
        <Detail label="Price" value={`₹${v.price}`} />
        <Detail label="Location" value={v.location} />
      </div>

      {/* 🕒 Meta */}
      <p className="text-sm text-gray-500 mt-4">
        Listed on {new Date(v.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: any }) {
  return (
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
