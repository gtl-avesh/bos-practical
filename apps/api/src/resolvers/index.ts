import { Vehicle } from "../db/models/Vehicle";

export const resolvers = {
   Vehicle: {
    id: (parent: any) => parent._id.toString()
  },
  Query: {
    _health: () => "OK",

    vehicles: async (_: any, { filter, page = 1, limit = 10 }: any) => {
      const query: any = {};

      if (filter?.manufacturer) {
        query.manufacturer = filter.manufacturer;
      }

      if (filter?.year) {
        query.year = filter.year;
      }

      if (filter?.minPrice || filter?.maxPrice) {
        query.price = {};
        if (filter.minPrice) query.price.$gte = filter.minPrice;
        if (filter.maxPrice) query.price.$lte = filter.maxPrice;
      }

      const skip = (page - 1) * limit;

      const [data, total] = await Promise.all([
        Vehicle.find(query).skip(skip).limit(limit).lean(),
        Vehicle.countDocuments(query)
      ]);
      
      return {
        data,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      };
    },

    vehicleById: async (_: any, { id }: any) => {
      return Vehicle.findById(id).lean();
    }
  },

  Mutation: {
    createVehicle: async (_: any, { input }: any) => {
      const vehicle = await Vehicle.create(input);
      return vehicle;
    },

    updateVehicle: async (_: any, { id, input }: any) => {
      const vehicle = await Vehicle.findByIdAndUpdate(
        id,
        input,
        { new: true }
      );
      if (!vehicle) throw new Error("Vehicle not found");
      return vehicle;
    },

    deleteVehicle: async (_: any, { id }: any) => {
      const result = await Vehicle.findByIdAndDelete(id);
      return Boolean(result);
    }
  }
};
