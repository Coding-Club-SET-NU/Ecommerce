import api from "./axios";

// Passing countryCode as an argument to the function
export const stateList = (countryCode) =>
  api.get("/states", {
    params: {
      country_code: countryCode,
    },
  });