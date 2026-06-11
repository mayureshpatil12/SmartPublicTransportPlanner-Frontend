import React, { useEffect, useState } from "react";
import DisplayUserRoutes from "./DisplayUserRoutes";
import RouteFilterNavbar from "../navbar/RouteFilterNavbar";

export default function FetchUserRoutes() {
  let [routes, setRoutes] = useState(null);

  async function fetchRoutes() {
    let response = await fetch("http://localhost:8080/api/v1/routes/filter");
    let responseObject = await response.json();
    setRoutes(responseObject.data || []);
  }

  async function filterRoutes(source, destination, vehicleType) {
    let urlSearchParams = new URLSearchParams();

    if (source !== "") urlSearchParams.append("source", source);
    if (destination !== "") urlSearchParams.append("destination", destination);
    if (vehicleType !== "All") urlSearchParams.append("vehicleType", vehicleType);
   
    let response = await fetch(
      `http://localhost:8080/api/v1/routes/filter?${urlSearchParams.toString()}`
    );
    let responseObject = await response.json();
    setRoutes(responseObject.data || []);
  }

  useEffect(() => {
    fetchRoutes();
  }, []);

  return (
    <div>
      <RouteFilterNavbar onFilterRoutes={filterRoutes} />

      {routes === null ? (
        <h2 className="text-center mt-4">Loading...</h2>
      ) : (
        <DisplayUserRoutes routesValue={routes} />
      )}
    </div>
  );
}
