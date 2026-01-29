import { gql } from "@apollo/client";

export const GET_VEHICLES = gql`
  query GetVehicles($page: Int, $limit: Int, $filter: VehicleFilterInput) {
    vehicles(page: $page, limit: $limit, filter: $filter) {
      data {
        id
        manufacturer
        model
        price
        year
        location
      }
      pagination {
        page
        total
        totalPages
      }
    }
  }
`;
