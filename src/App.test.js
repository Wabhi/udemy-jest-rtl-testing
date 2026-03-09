import { render, screen, waitFor } from "@testing-library/react";
import user from "@testing-library/user-event";
import App from "./App";

test("show 6 products by default", async () => {
  render(<App />);
  const titles = await screen.findAllByRole("heading");
  expect(titles).toHaveLength(6);
});

test("click on button loads 6 more products", async () => {
  render(<App />);
  const button = await screen.findByRole("button", {
    name: /load more/i,
  });
  user.click(button);
  await waitFor(async () => {
    const titles = await screen.findAllByRole("heading");
    expect(titles).toHaveLength(12);
  });
});

test("can recieve a new user and show it on a list", () => {
  render(<App />);
  const name = screen.getByRole("textbox", {
    name: /name/i,
  });
  const email = screen.getByRole("textbox", {
    name: /email/i,
  });
  const button = screen.getByRole("button", { name: /add user/i });
  user.click(name);
  user.keyboard("jane");
  user.click(email);
  user.keyboard("jane@jane.com");
  user.click(button);

  const names = screen.getByRole("cell", { name: "jane" });
  const emails = screen.getByRole("cell", { name: "jane@jane.com" });
  expect(names).toBeInTheDocument();
  expect(emails).toBeInTheDocument();
});
