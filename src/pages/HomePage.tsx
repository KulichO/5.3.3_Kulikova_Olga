import { SearchBar } from "../modules/vacancies";
import { FiltersBlock } from "../modules/vacancies";
import { VacanciesList } from "../modules/vacancies";
import { PaginationBlock } from "../modules/vacancies";

import { Box, Container, Divider, Grid } from "@mantine/core";
import { useSearchParams, useParams } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { useEffect } from "react";
import { setSearch, setSkills, setCity } from "../store/vacanciesSlice";
import { CityTabs } from "../modules/vacancies/CityTabs";
import {
  selectSearch,
  selectCity,
  selectSkills,
} from "../store/vacanciesSelectors";

export function HomePage() {
  const dispatch = useAppDispatch();

  const search = useAppSelector(selectSearch);
  const city = useAppSelector(selectCity);
  const skills = useAppSelector(selectSkills);

  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";
  const skillsQuery = searchParams.get("skills") || "";
  const { citySlug } = useParams();

  const CITY_MAP: Record<string, string> = {
    moscow: "1",
    petersburg: "2",
  };

  useEffect(() => {
    if (!citySlug) return;

    const cityId = CITY_MAP[citySlug];

    if (cityId && cityId !== city) {
      dispatch(setCity(cityId));
    }
  }, [citySlug, city, dispatch]);

  useEffect(() => {
    if (searchQuery) {
      dispatch(setSearch(searchQuery));
    }

    if (skillsQuery) {
      dispatch(setSkills(skillsQuery.split(",").map((s) => s.trim())));
    }
  }, []);

  useEffect(() => {
    const params: Record<string, string> = {};

    if (search) {
      params.search = search;
    }

    if (skills.length > 0) {
      params.skills = skills.join(",");
    }

    setSearchParams(params);
  }, [search, skills]);

  return (
    <>
      <Box
        bg={"#F6F6F7"}
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Container size="xl" p={0}>
          <SearchBar />
        </Container>

        <Divider color="#E6E6E6" size="xs" />

        <Container
          size="xl"
          p={0}
          style={{ display: "flex", justifyContent: "center" }}
        >
          <Grid gutter={24}>
            <Grid.Col span="content">
              <Box w={320}>
                <FiltersBlock />
              </Box>
            </Grid.Col>

            <Grid.Col span="auto">
              <CityTabs />
              <VacanciesList />
            </Grid.Col>
          </Grid>
        </Container>
        <Box mt="auto" py={24}>
          <PaginationBlock />
        </Box>
      </Box>
    </>
  );
}
