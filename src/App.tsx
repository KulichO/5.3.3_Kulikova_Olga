import { RouterProvider } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { useEffect } from "react";
import { fetchVacancies } from "./store/vacanciesSlice";
import {
  selectSearch,
  selectCity,
  selectSkills,
  selectPage,
  selectPerPage,
} from "./store/vacanciesSelectors";
import { router } from "./ router";

function App() {
  const dispatch = useAppDispatch();

  const search = useAppSelector(selectSearch);
  const city = useAppSelector(selectCity);
  const skills = useAppSelector(selectSkills);
  const page = useAppSelector(selectPage);
  const perPage = useAppSelector(selectPerPage);

  useEffect(() => {
    dispatch(fetchVacancies());
  }, [dispatch, search, city, skills, page, perPage]);

  return <RouterProvider router={router} />;
}

export default App;
