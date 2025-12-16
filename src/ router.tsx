import { AboutMePage } from "./pages/AboutMePage";
import type { LoaderFunctionArgs } from "react-router-dom";
import { VacanciesLayout } from "./pages/Layout";
import { NotFoundPage } from "./pages/NotFoundPage";
import { VacancyPage } from "./pages/VacancyPage";
import { HomePage } from "./pages/HomePage";
import { Navigate, createBrowserRouter } from "react-router-dom";

const idLoader = ({ params }: LoaderFunctionArgs) => {
  if (!params.id) {
    throw new Response("Not Found", { status: 404 });
  }
  return null;
};
const cityLoader = ({ params }: LoaderFunctionArgs) => {
  if (params.citySlug !== "moscow" && params.citySlug !== "petersburg") {
    throw new Response("Not Found", { status: 404 });
  }
  return null;
};

export const router = createBrowserRouter(
  [
    {
      element: <VacanciesLayout />,
      children: [
        { path: "/", element: <Navigate to="/vacancies/moscow" replace /> },
        {
          path: "/vacancies",
          element: <Navigate to="/vacancies/moscow" replace />,
        },
        {
          path: "/vacancies/:citySlug",
          element: <HomePage />,
          loader: cityLoader,
          errorElement: <NotFoundPage />,
        },
        {
          path: "/vacancy/:id",
          element: <VacancyPage />,
          loader: idLoader,
          errorElement: <NotFoundPage />,
        },
        {
          path: "/about",
          element: <AboutMePage />,
        },
        { path: "*", element: <NotFoundPage /> },
      ],
    },
  ],
  {
    basename: "/5.3.3_Kulikova_Olga",
  }
);
