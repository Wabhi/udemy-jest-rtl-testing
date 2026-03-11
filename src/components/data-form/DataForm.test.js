import { screen, render } from "@testing-library/react";
import DataForm from "./DataForm";

test("selecting diffrent elemnts", () => {
  render(<DataForm />);
  const elements = [
    screen.getByRole("button"),
    screen.getByLabelText("Email"),
    //  screen.getByLabelText(/email/i),
    screen.getByPlaceholderText("Red"),
    screen.getByText("Enter Data"),
    //  screen.getByText(/enter data/i),
    screen.getByDisplayValue("abhi@gmail.com"),
    screen.getByAltText("data"),
    screen.getByTitle("click when ready to submit"),
    screen.getByTestId("image wrapper"),
  ];
  for (let element of elements) {
    expect(element).toBeInTheDocument();
  }
});
