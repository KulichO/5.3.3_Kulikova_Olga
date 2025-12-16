import { Header } from "../modules/header";
import { Outlet } from "react-router-dom";

export function VacanciesLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
