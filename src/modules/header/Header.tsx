import {
  Group,
  Container,
  Text,
  Image,
  UnstyledButton,
  Box,
} from "@mantine/core";
import Icon from "../../assets/icon.svg";
import InactiveIcon from "../../assets/aboutMe.svg";
import ActiveIcon from "../../assets/user-circle.svg";
import { Link, useMatch } from "react-router-dom";

export function Header() {
  const aboutMatch = useMatch({
    path: "/about",
    end: false,
  });

  const homeMatch = useMatch({
    path: "/vacancies",
    end: false,
  });

  return (
    <Container
      fluid
      p={0}
      bg="white"
      py={15}
      px={20}
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Group justify="space-between" align="center">
        <Group>
          <Image src={Icon} alt="logo" w={30} h={30} radius="xl" />
          <Text fz={16}>.FrontEnd</Text>
        </Group>

        <Group align="center" gap="xl">
          <UnstyledButton component={Link} to="/vacancies/moscow">
            <Group align="center" gap="xs">
              <Text fw={500} c={homeMatch ? "black" : "#0F0F1080"}>
                Вакансии FE
              </Text>
              {homeMatch ? (
                <Box bg="brand.6" style={{ borderRadius: "50%" }} w={6} h={6} />
              ) : (
                <Box w={6} h={6} />
              )}
            </Group>
          </UnstyledButton>

          <UnstyledButton component={Link} to="/about">
            <Group align="center" gap="4">
              <Image
                src={aboutMatch ? ActiveIcon : InactiveIcon}
                w={24}
                h={24}
              />
              <Text fw={500} c={aboutMatch ? "black" : "#0F0F1080"}>
                Обо мне
              </Text>
              {aboutMatch ? (
                <Box
                  bg="brand.6"
                  style={{ borderRadius: "50%" }}
                  w={6}
                  h={6}
                  ml={6}
                />
              ) : (
                <Box w={6} h={6} />
              )}
            </Group>
          </UnstyledButton>
        </Group>

        <Group w={116} />
      </Group>
    </Container>
  );
}
