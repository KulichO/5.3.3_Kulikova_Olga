import { Box, Card, Title, Text } from "@mantine/core";

export function AboutMePage() {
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
        <Card w={660} radius={12} mt={8} p={24}>
          <Title fz={26} fw={700} mb={12}>
            Иван Васильев
          </Title>
          <Text fz={16} fw={400}>
            Привет! Я - Frontend-разработчик. Пишу приложения на React +
            TypeScript + Redux Toolkit.
          </Text>
        </Card>
      </Box>
    </>
  );
}
