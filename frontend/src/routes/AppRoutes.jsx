import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import Bills from "../pages/Bills";
import Recommendations from "../pages/Recommendations";
import History from "../pages/History";
import Settings from "../pages/Settings";
import Chat from "../pages/Chat";

import ProtectedRoute from "./ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },

  {
    path: "/login",
    element: <Login />,
  },

  {
    path: "/register",
    element: <Register />,
  },

  {
  path: "/app",
  element: (
    <ProtectedRoute>
      <MainLayout />
    </ProtectedRoute>
  ),
  children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "bills",
        element: <Bills />,
      },
      {
        path: "recommendations",
        element: <Recommendations />,
      },
      {
        path: "history",
        element: <History />,
      },
      {
  path: "chat",
  element: <Chat />,
},
      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },
]);

function AppRoutes() {
  return <RouterProvider router={router} />;
}

export default AppRoutes;