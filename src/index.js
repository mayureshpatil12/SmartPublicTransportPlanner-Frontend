import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.min.js"
import "../node_modules/bootstrap-icons/font/bootstrap-icons.min.css"
import 'react-toastify/dist/ReactToastify.css';
import FetchRoutes from './components/route/FetchRoutes.jsx';
import AddRoutes from './components/route/AddRoutes.jsx';
import AddVehicle from './components/vehicle/AddVehicle.jsx';
import UpdateRoutes from './components/route/UpdateRoutes.jsx';
import UserHome from './userComponents/UserHome.jsx';
import FetchUserRoutes from './userComponents/routes/FetchUserRoutes.jsx';
import { ToastContainer, Zoom } from 'react-toastify';
import UserBookings from './userComponents/booking/UserBookings.jsx';

let routes = createBrowserRouter([
  {
    path:"/admin",
    element:<App/>,
    children: [
      {
        element: <FetchRoutes pageType="dashboard" />, index: true
      },
      {
        path: "add-route",
        element: <AddRoutes />
      },
      {
        path: "",
        element: <FetchRoutes pageType="dashboard" />
      },
      {
        path: "routes",
        element: <FetchRoutes pageType="view-routes" />
      },
      {
        path: "update-route/:routeId",
        element: <UpdateRoutes />
      },
      {
        path: "add-vehicle",
        element: <AddVehicle />
      }
    ]
  },
  {
    path: "/",
    element: <UserHome />,
    children: [
      {
        element: <FetchUserRoutes />,
        index: true
      },
      {
        path: "routes",
        element: <FetchUserRoutes />
      },
      {
        path:"booking",
        element:<UserBookings/>
      }
    ]
  }
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
<>
  <RouterProvider router={routes}>
  </RouterProvider>
  <ToastContainer
    position="top-right"
    autoClose={2000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="dark"
    transition={Zoom}
  />
</>
);
