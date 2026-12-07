import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => localStorage.clear());

async function add(text: string) {
  await userEvent.type(screen.getByRole("textbox"), `${text}{Enter}`);
}

test("Enter adds a todo to the bottom and empties the input", async () => {
  render(<App />);
  await add("Buy milk");
  await add("Walk dog");
  const items = screen.getAllByRole("listitem");
  expect(items[0]).toHaveTextContent("Buy milk");
  expect(items[1]).toHaveTextContent("Walk dog");
  expect(screen.getByRole("textbox")).toHaveValue("");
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
  await userEvent.type(screen.getByRole("textbox"), "  Buy milk  ");
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.getByText("Buy milk")).toBeInTheDocument();
  expect(screen.getByRole("textbox")).toHaveValue("");
});

test("the Add button adds nothing when the input is empty or only spaces", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  await userEvent.type(screen.getByRole("textbox"), "   ");
  await userEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});

test("on phones the header is pinned and the card starts below it; on wider screens the card overlaps it", () => {
  render(<App />);
  const header = screen.getByRole("banner");
  expect(header).toHaveClass("sticky", "top-0", "sm:static");
  const card = screen.getByRole("textbox").closest("div");
  expect(card).not.toHaveClass("-mt-8");
  expect(card).toHaveClass("sm:-mt-8");
});
