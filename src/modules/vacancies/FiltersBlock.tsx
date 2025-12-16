import {
  PillsInput,
  Pill,
  Card,
  Button,
  Text,
  Image,
  Group,
  Stack,
} from "@mantine/core";
import PlusIcon from "../../assets/plus.svg";
import { addSkill, removeSkill } from "../../store/vacanciesSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useState } from "react";
import type { KeyboardEvent } from "react";
import { selectSkills } from "../../store/vacanciesSelectors";

export function FiltersBlock() {
  const dispatch = useAppDispatch();
  const skills = useAppSelector(selectSkills);

  const [localSkill, setLocalSkill] = useState("");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      dispatch(addSkill(localSkill));
      setLocalSkill("");
    }
  };
  const handleClick = () => {
    dispatch(addSkill(localSkill));
    setLocalSkill("");
  };

  return (
    <Stack gap="xs" mt={24}>
      <Card w={320} p={24} radius="md">
        <Text pb={12} fz={14} fw={600}>
          Ключевые навыки
        </Text>

        <Group pb={12} gap="xs">
          <PillsInput w={220} radius="md">
            <PillsInput.Field
              placeholder="Навык"
              value={localSkill}
              onChange={(e) => setLocalSkill(e.target.value)}
              onKeyDown={handleKeyDown}
            ></PillsInput.Field>
          </PillsInput>

          <Button
            h={36}
            w={38}
            color="brand.1"
            radius="md"
            p={0}
            fw={500}
            style={{ opacity: 0.5 }}
            onClick={handleClick}
            aria-label="add-skill"
          >
            <Image src={PlusIcon} w={26} h={26} />
          </Button>
        </Group>
        <Pill.Group w={220}>
          {skills.map((skill) => (
            <Pill
              key={skill}
              withRemoveButton
              onRemove={() => dispatch(removeSkill(skill))}
              styles={{
                remove: {
                  color: "#0F0F1080",
                },
              }}
              removeButtonProps={{
                "aria-label": `remove-skill-${skill}`,
              }}
            >
              {skill}
            </Pill>
          ))}
        </Pill.Group>

        <Group></Group>
      </Card>
    </Stack>
  );
}
