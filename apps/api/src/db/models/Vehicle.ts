import mongoose, { Schema, Model } from "mongoose";

type VehicleSchemaType = {
  manufacturer: string;
  model: string;
  fuelType: string;
  transmission: string;
  price: number;
  mileage: number;
  year: number;
  location: string;
};

const VehicleSchema = new Schema<VehicleSchemaType>(
  {
    manufacturer: { type: String, required: true },
    model: { type: String, required: true },
    fuelType: { type: String, required: true },
    transmission: { type: String, required: true },
    price: { type: Number, required: true },
    mileage: { type: Number, required: true },
    year: { type: Number, required: true },
    location: { type: String, required: true }
  },
  { timestamps: true }
);

// Indexes
VehicleSchema.index({ manufacturer: 1, year: 1 });
VehicleSchema.index({ price: 1 });

export const Vehicle: Model<VehicleSchemaType> =
  mongoose.models.Vehicle as Model<VehicleSchemaType> ??
  mongoose.model<VehicleSchemaType>("Vehicle", VehicleSchema);
