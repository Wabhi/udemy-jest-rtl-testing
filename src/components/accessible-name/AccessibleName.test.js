import { render, screen } from "@testing-library/react";
import AcceessibleName from "./AccessibleName";

test("can select by accessible name", () => {
  render(<AcceessibleName />);
  const submitButton = screen.getByRole("button", {
    name: /submit/i,
  });
  const cancelButton = screen.getByRole("button", {
    name: /cancel/i,
  });
  expect(submitButton).toBeInTheDocument();
  expect(cancelButton).toBeInTheDocument();
});

test("make sure two inputs rendered, show an email and search input", () => {
  render(<AcceessibleName />);
  const emailInput = screen.getByRole("textbox", {
    name: /email/i,
  });
  const searchInput = screen.getByRole("textbox", {
    name: /search/i,
  });
  expect(emailInput).toBeInTheDocument();
  expect(searchInput).toBeInTheDocument();
});

test("find element based on lable", () => {
  render(<AcceessibleName />);
  const signInButton = screen.getByRole("button", {
    name: /sign in/i,
  });
  const signOutButton = screen.getByRole("button", {
    name: /sign out/i,
  });
  expect(signInButton).toBeInTheDocument();
  expect(signOutButton).toBeInTheDocument();
});
