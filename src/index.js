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
import Register from './userComponents/authentication/Register.jsx';
import Login from './userComponents/authentication/Login.jsx';
import MyBookings from './userComponents/booking/MyBookings.jsx';
import ReportBooking from './userComponents/booking/ReportBooking.jsx';
import UserProfile from './userComponents/profile/UserProfile.jsx';
import AdminBookings from './components/booking/AdminBookings.jsx';
import AdminReports from './components/reports/AdminReports.jsx';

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
      },
      {
        path: "bookings",
        element: <AdminBookings />
      },
      {
        path: "reports",
        element: <AdminReports />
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
      },
      {
        path:"bookings",
        element:<MyBookings/>
      },
      {
        path:"bookings/:bookingId/report",
        element:<ReportBooking/>
      },
      {
        path:"profile",
        element:<UserProfile/>
      },
      {
    path:"register",
    element:<Register/>
      },
      {
    path:"login",
    element:<Login/>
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
