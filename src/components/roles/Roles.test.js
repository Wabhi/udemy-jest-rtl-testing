import { screen, render } from "@testing-library/react";
import Roles from "./Roles";

describe("testing roles component...", () => {
  test("render the role component", () => {
    render(<Roles />);
    const text = screen.getByText("Roles");
    expect(text).toBeInTheDocument();
  });
  test("can find elements by role", () => {
    render(<Roles />);
    const roles = [
      "link",
      "button",
      "contentinfo",
      "heading",
      "banner",
      "img",
      "checkbox",
      "spinbutton",
      "radio",
      "textbox",
      "listitem",
      "list",
    ];
    for (let role of roles) {
      const elm = screen.getByRole(role);
      expect(elm).toBeInTheDocument();
    }
  });
});
