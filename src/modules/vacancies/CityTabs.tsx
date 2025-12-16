import { Tabs, Stack } from "@mantine/core";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";

export function CityTabs() {
  const navigate = useNavigate();
  const { citySlug } = useParams();
  const activeTab = citySlug === "petersburg" ? "petersburg" : "moscow";
  const [searchParams] = useSearchParams();

  const handleChande = (value: string | null) => {
    if (value === "moscow" || value === "petersburg") {
      const search = searchParams.toString();
      navigate({
        pathname: `/vacancies/${value}`,
        search: search ? `?${search}` : "",
      });
    }
  };

  return (
    <Stack gap="xs" mt={24}>
      <Tabs
        value={activeTab}
        onChange={handleChande}
        variant="unstyled"
        classNames={{ tab: "city-tab" }}
      >
        <Tabs.List>
          <Tabs.Tab value="moscow" fz={14} fw={400}>
            Москва
          </Tabs.Tab>
          <Tabs.Tab value="petersburg" fz={14} fw={400}>
            Санкт-Петербург
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>
    </Stack>
  );
}
