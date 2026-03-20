import { createBrowserRouter, Outlet } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <Outlet />
      </div>
    ),
    errorElement: <div>Global Error page</div>,
    children: [
      { index: true, element: <div>Homepage</div> },
      // inne routes ...routesName
    ],
  },
]);
