import React, { useEffect, useState } from "react";
import DisplayRoutes from "./DisplayRoutes";
import { toast } from "react-toastify";

export default function FetchRoutes({ pageType = "dashboard" }) {
  let [routes, setRoutes] = useState(null);

  function hasAssignedVehicles(route) {
    return route.vehicles && route.vehicles.length > 0;
  }

  async function fetchRoutes() {
    let response = await fetch("http://localhost:8080/api/v1/admin/routes");
    let responseObject = await response.json();

    console.log(responseObject.data);
    setRoutes(responseObject.data || []);
  }

  async function deleteRoute(routeId) {
    let confirmDelete = window.confirm("Are you sure you want to delete this route?");

    if (confirmDelete) {
      let response = await fetch(
        `http://localhost:8080/api/v1/admin/routes/${routeId}`,
        {
          method: "DELETE",
        }
      );

      let responseObject = await response.json();

      if (response.status === 400) {
        toast.error(responseObject.message || "Route not deleted!");
      } else {
        toast.success("Route Deleted Successfully");
        setRoutes(routes.filter((route) => route.routeId !== routeId));
      }

      fetchRoutes();
    }
  }

  useEffect(() => {
    fetchRoutes();
  }, []);

  if (routes === null) {
    return <h2 className="text-center mt-4">Loading...</h2>;
  }

  let displayRoutes =
    pageType === "view-routes"
      ? routes
      : routes.filter((route) => hasAssignedVehicles(route));

  return (
    <DisplayRoutes
      routes={displayRoutes}
      onDeleteRoute={deleteRoute}
      pageType={pageType}
    />
  );
}
