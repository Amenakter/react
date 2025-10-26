import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./Components/Root/Root";
import NotFoundPage from "./Components/NotFoundPage/NotFoundPage";
import Statistics from "./Components/Statistics/Statistics";
import AppliedJob from "./Components/AppliedJob/AppliedJob";
import Blog from "./Components/Blog/Blog";
import JobDetails from "./Components/JobDetails/Jobdetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <NotFoundPage></NotFoundPage>,
    children: [
      {
        path: "/",
        element: <Statistics></Statistics>,
      },
      {
        path: "job/:jobId",
        element: <JobDetails></JobDetails>,
        loader: () => fetch("./jobs.json"),
      },
      {
        path: "applied-jobs",
        element: <AppliedJob></AppliedJob>,
        loader: () => fetch("./jobs.json"),
      },
      {
        path: "blogs",
        element: <Blog></Blog>,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
