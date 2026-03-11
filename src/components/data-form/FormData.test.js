import { render, screen, within } from "@testing-library/react";
import FormData from "./FormData";

test("the form display two buttons", () => {
  render(<FormData />);
  const form = screen.getByRole('form')
  const btns = within(form).getAllByRole('button')
//   const btns = screen.getAllByRole("button");
  expect(btns).toHaveLength(2);
});

test("the form displays two buttons", () => {
  render(<FormData />);
  const form = screen.getByRole('form');
  const btns = within(form).getAllByRole('button');
  expect(btns).toHaveLength(2);
});
