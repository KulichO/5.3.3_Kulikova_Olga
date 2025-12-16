import { render, screen, userEvent } from "../../test-utils";
import { it, expect, vi, beforeEach, describe } from "vitest";
import { FiltersBlock } from "./FiltersBlock";

const mockDispatch = vi.fn();

const mockState = {
  vacancies: {
    skills: [] as string[],
    city: null as string | null,
  },
};

vi.mock("../../store/hooks", () => ({
  useAppDispatch: () => mockDispatch,
  useAppSelector: (selector: any) => selector(mockState),
}));

beforeEach(() => {
  mockDispatch.mockClear();
  mockState.vacancies.skills = [];
  mockState.vacancies.city = null;
});

describe("Skills", () => {
  it("Инпут рендерится", async () => {
    render(<FiltersBlock />);

    const input = screen.getByPlaceholderText("Навык");
    expect(input).toBeInTheDocument();

    await userEvent.type(input, "текст");

    expect(input).toHaveValue("текст");
  });

  it('Клик по "Enter" добавляет pill в список', async () => {
    render(<FiltersBlock />);

    const input = screen.getByPlaceholderText("Навык");
    expect(input).toBeInTheDocument();

    await userEvent.type(input, "текст");
    await userEvent.keyboard("{Enter}");

    expect(mockDispatch).toHaveBeenCalledTimes(1);
    const action = mockDispatch.mock.calls[0][0];

    expect(action.type).toContain("addSkill");
    expect(action.payload).toBe("текст");
  });

  it('Клик по "+" добавляет pill в список', async () => {
    render(<FiltersBlock />);

    const input = screen.getByPlaceholderText("Навык");
    const addBtn = screen.getByRole("button", { name: "add-skill" });

    expect(input).toBeInTheDocument();

    await userEvent.type(input, "текст");
    await userEvent.click(addBtn);

    expect(mockDispatch).toHaveBeenCalledTimes(1);
    const action = mockDispatch.mock.calls[0][0];

    expect(action.type).toContain("addSkill");
    expect(action.payload).toBe("текст");
  });

  it("Клик по крестику удаляет pill", async () => {
    mockState.vacancies.skills = ["React"];

    render(<FiltersBlock />);

    const pill = screen.getByText("React");
    expect(pill).toBeInTheDocument();

    const removeBtn = document.querySelector(
      '[aria-label="remove-skill-React"]'
    ) as HTMLElement;

    expect(removeBtn).not.toBeNull();

    await userEvent.click(removeBtn);

    expect(mockDispatch).toHaveBeenCalledTimes(1);
    const action = mockDispatch.mock.calls[0][0];
    expect(action.type).toContain("removeSkill");
    expect(action.payload).toBe("React");
  });
});
