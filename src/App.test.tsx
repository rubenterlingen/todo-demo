import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => localStorage.clear());

async function add(text: string) {
  await userEvent.type(screen.getByLabelText("New todo"), `${text}{Enter}`);
}

test("Enter adds a todo to the bottom and empties the input", async () => {
  render(<App />);
  await add("Buy milk");
  await add("Walk dog");
  const items = screen.getAllByRole("listitem");
  expect(items[0]).toHaveTextContent("Buy milk");
  expect(items[1]).toHaveTextContent("Walk dog");
  expect(screen.getByLabelText("New todo")).toHaveValue("");
});

test("empty or space-only input adds nothing, and text is trimmed", async () => {
  render(<App />);
  await add("");
  await add("   ");
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  await add("  Pay rent  ");
  expect(screen.getByText("Pay rent")).toBeInTheDocument();
});

test("ticking a todo strikes it through, ticking again reopens it", async () => {
  render(<App />);
  await add("Buy milk");
  const box = screen.getByRole("checkbox");
  await userEvent.click(box);
  expect(box).toBeChecked();
  expect(screen.getByText("Buy milk")).toHaveStyle("text-decoration: line-through");
  await userEvent.click(box);
  expect(box).not.toBeChecked();
  expect(screen.getByText("Buy milk")).not.toHaveStyle("text-decoration: line-through");
});

test("Delete removes a todo", async () => {
  render(<App />);
  await add("Buy milk");
  await add("Walk dog");
  await userEvent.click(screen.getByRole("button", { name: "Delete Buy milk" }));
  const items = screen.getAllByRole("listitem");
  expect(items).toHaveLength(1);
  expect(items[0]).toHaveTextContent("Walk dog");
});

test("a deleted todo stays gone after a reload", async () => {
  const { unmount } = render(<App />);
  await add("Buy milk");
  await userEvent.click(screen.getByRole("button", { name: "Delete Buy milk" }));
  unmount();
  render(<App />);
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});

test("the list and done state survive a reload", async () => {
  const { unmount } = render(<App />);
  await add("Buy milk");
  await add("Walk dog");
  await userEvent.click(screen.getAllByRole("checkbox")[1]);
  unmount();
  render(<App />);
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  const boxes = screen.getAllByRole("checkbox");
  expect(boxes[0]).not.toBeChecked();
  expect(boxes[1]).toBeChecked();
});

test("the Add button adds a todo and empties the input", async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText("New todo"), "  Buy milk  ");
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByText("Buy milk")).toBeInTheDocument();
  expect(screen.getByLabelText("New todo")).toHaveValue("");
});

test("the Add button adds nothing when the input is empty or only spaces", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  await userEvent.type(screen.getByLabelText("New todo"), "   ");
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});

test("on phones the header is pinned and the card starts below it; on wider screens the card overlaps it", () => {
  render(<App />);
  const header = screen.getByRole("banner");
  expect(header).toHaveClass("sticky", "top-0", "sm:static");
  const card = screen.getByLabelText("New todo").closest("div");
  expect(card).not.toHaveClass("-mt-8");
  expect(card).toHaveClass("sm:-mt-8");
});

describe("search", () => {
  const search = () => screen.getByLabelText("Search todos");

  test("shows only matching todos, ignoring case and surrounding spaces", async () => {
    render(<App />);
    await add("Buy milk");
    await add("Walk dog");
    await userEvent.type(search(), "  MILK ");
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.queryByText("Walk dog")).not.toBeInTheDocument();
  });

  test("clearing the search brings every todo back, and none were deleted", async () => {
    render(<App />);
    await add("Buy milk");
    await add("Walk dog");
    await userEvent.type(search(), "milk");
    expect(JSON.parse(localStorage.getItem("todos")!)).toHaveLength(2);
    await userEvent.clear(search());
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  test("ticking and deleting work while searching", async () => {
    render(<App />);
    await add("Buy milk");
    await add("Walk dog");
    await userEvent.type(search(), "milk");
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).toBeChecked();
    await userEvent.click(screen.getByLabelText("Delete Buy milk"));
    expect(screen.getByText("No todos match")).toBeInTheDocument();
    await userEvent.clear(search());
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("Walk dog")).toBeInTheDocument();
  });

  test("says so when nothing matches, but not when there are no todos", async () => {
    render(<App />);
    expect(screen.queryByText("No todos match")).not.toBeInTheDocument();
    await add("Buy milk");
    await userEvent.type(search(), "zzz");
    expect(screen.getByText("No todos match")).toBeInTheDocument();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });

  test("the search is not saved across a reload", async () => {
    const { unmount } = render(<App />);
    await add("Buy milk");
    await userEvent.type(search(), "zzz");
    unmount();
    render(<App />);
    expect(search()).toHaveValue("");
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
  });
});
