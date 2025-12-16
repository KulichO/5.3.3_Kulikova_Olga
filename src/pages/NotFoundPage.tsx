import { Card, Button, Title, Text, Box, Group, Image } from "@mantine/core";
import { Link } from "react-router-dom";
import CatGif from "../assets/sad-cat.gif";

export function NotFoundPage() {
  return (
    <>
      <Box
        bg={"#F6F6F7"}
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
        pt={24}
      >
        <Card w={707} radius={12}>
          <Group
            pt={32}
            pr={32}
            pl={32}
            justify="space-between"
            wrap="nowrap"
            gap={24}
            align="center"
          >
            <Box maw={430}>
              <Title fz={34} fw={700}>
                Упс! Такой страницы не существует
              </Title>
              <Text fz={18} fw={400} mt={16}>
                Давайте перейдём к началу.
              </Text>
            </Box>
            <Button
              w={135}
              h={42}
              radius="sm"
              component={Link}
              to="/vacancies/moscow"
            >
              На главную
            </Button>
          </Group>
          <Box p={32}>
            <Image radius={12} src={CatGif}></Image>
          </Box>
        </Card>
      </Box>
    </>
  );
}
