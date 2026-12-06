import html from "../index.html?raw";
import css from "./index.css?raw";

test("the phone status bar is the same colour as the header", () => {
  const statusBar = html.match(/name="theme-color" content="([^"]+)"/)?.[1];
  const header = css.match(/--color-brand:\s*([^;]+);/)?.[1];
  expect(statusBar).toBeDefined();
  expect(statusBar?.toLowerCase()).toBe(header?.trim().toLowerCase());
});
