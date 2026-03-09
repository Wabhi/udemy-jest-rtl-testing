import { render, screen } from "@testing-library/react";
import user from "@testing-library/user-event";
import UserFrom from "./UserForm";

describe("testing user form", () => {
  test("it shows two inputs name and email and a button to add user", () => {
    //render the component
    render(<UserFrom />);
    //manipulate the component or find the element in it
    const inputs = screen.getAllByRole("textbox");
    const button = screen.getByRole("button");
    //assertion make sure the component is doing what we expected to do it
    expect(inputs).toHaveLength(2);
    expect(button).toBeInTheDocument();
  });

  test("it calls onUserAdd when the form is submitted, not best implementation", () => {
    //not the best implementation.................
    //try to render my component
    const argList = [];
    const callback = (...agrs) => {
      argList.push(agrs);
    };
    render(<UserFrom onAddUser={callback} />);
    const [nameInput, emailInput] = screen.getAllByRole("textbox");
    //simulate typing in a name
    //siulate typing in an email
    user.click(nameInput);
    user.keyboard("jane");
    user.click(emailInput);
    user.keyboard("jane@gmail.com");
    //find the button
    const button = screen.getByRole("button");
    //simulate clicking the button
    user.click(button);
    //assertion to make sure 'onUserAdd' get called with email/name
    expect(argList).toHaveLength(1);
    expect(argList[0][0]).toEqual({ name: "jane", email: "jane@gmail.com" });
  });

  test("it calls onUserAdd when the form is submitted, with best implementation", async () => {
  const mockFn = jest.fn();
  render(<UserFrom onAddUser={mockFn} />);
  const nameInput = screen.getByRole("textbox", { name: /name/i });
  const emailInput = screen.getByRole("textbox", { name: /email/i });
  const button = screen.getByRole("button", { name: /add user/i });
  await user.type(nameInput, "jane");
  await user.type(emailInput, "jane@gmail.com");
  await user.click(button);
  expect(mockFn).toHaveBeenCalled();
  expect(mockFn).toHaveBeenCalledWith({
    name: "jane",
    email: "jane@gmail.com",
  });
});

test('empties the two inputs when form is submitted', async () => {
  render(<UserFrom onAddUser={()=>{}}/>)
  const nameInput = screen.getByRole("textbox", { name: /name/i });
  const emailInput = screen.getByRole("textbox", { name: /email/i });
  const button = screen.getByRole("button", { name: /add user/i });

  await user.click(nameInput)
  await user.keyboard('jane')
  await user.click(emailInput)
  await user.keyboard('jane@jane.com')
  await user.click(button)
  expect(nameInput).toHaveValue('')
  expect(emailInput).toHaveValue('')
})
});
