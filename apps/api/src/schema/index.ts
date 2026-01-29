import { gql } from "graphql-tag";

export const typeDefs = gql`
  """
  Supported fuel types
  """
  enum FuelType {
    PETROL
    DIESEL
    ELECTRIC
    HYBRID
  }

  """
  Transmission type
  """
  enum Transmission {
    MANUAL
    AUTOMATIC
  }

  """
  Vehicle entity
  """
  type Vehicle {
    id: ID!
    manufacturer: String!
    model: String!
    fuelType: FuelType!
    transmission: Transmission!
    price: Int!
    mileage: Int!
    year: Int!
    location: String!
    createdAt: String!
    updatedAt: String!
  }

  """
  Filters for vehicle listing
  """
  input VehicleFilterInput {
    manufacturer: String
    fuelType: FuelType
    minPrice: Int
    maxPrice: Int
    year: Int
  }

  """
  Pagination metadata
  """
  type PaginationInfo {
    page: Int!
    limit: Int!
    total: Int!
    totalPages: Int!
  }

  """
  Paginated vehicle response
  """
  type VehicleConnection {
    data: [Vehicle!]!
    pagination: PaginationInfo!
  }

  """
  Inputs for mutations
  """
  input CreateVehicleInput {
    manufacturer: String!
    model: String!
    fuelType: FuelType!
    transmission: Transmission!
    price: Int!
    mileage: Int!
    year: Int!
    location: String!
  }

  input UpdateVehicleInput {
    manufacturer: String
    model: String
    fuelType: FuelType
    transmission: Transmission
    price: Int
    mileage: Int
    year: Int
    location: String
  }

  type Query {
    vehicles(
      filter: VehicleFilterInput
      page: Int = 1
      limit: Int = 10
    ): VehicleConnection!

    vehicleById(id: ID!): Vehicle

    _health: String!
  }

  type Mutation {
    createVehicle(input: CreateVehicleInput!): Vehicle!
    updateVehicle(id: ID!, input: UpdateVehicleInput!): Vehicle!
    deleteVehicle(id: ID!): Boolean!
  }
`;
