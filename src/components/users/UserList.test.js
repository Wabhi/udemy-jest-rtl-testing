// import { render, screen, within } from "@testing-library/react";
// import UserList from "./UserList";

// test("render one row per user", () => {
//   //render the component
//   const users = [
//     { name: "jane", email: "jane@jane.com" },
//     { name: "same", email: "same@same.com" },
//   ];
//   // render(<UserList users={users}/>)
//   const { container } = render(<UserList users={users} />);
//   //find all the row in table
//   // const rows = within(screen.getByTestId('users')).getAllByRole('row')
//   // expect(rows).toHaveLength(2)
//   const table = container.querySelector("table");
//   // console.log(table)
//   const rows = container.querySelectorAll("tbody tr");
//   expect(rows).toHaveLength(2);
//   //assertion correct number of rows in the table
// });

// test("render the email and name of each user", () => {
//   const users = [
//     { name: "jane", email: "jane@jane.com" },
//     { name: "same", email: "same@same.com" },
//   ];
//   render(<UserList users={users} />);
//   screen.logTestingPlaygroundURL();
//   for (let user of users) {
//     const name = screen.getByRole("cell", { name: user.name });
//     const email = screen.getByRole("cell", { name: user.email });
//     expect(name).toBeInTheDocument();
//     expect(email).toBeInTheDocument();
//   }
// });

import { render, screen, within } from "@testing-library/react";
import UserList from "./UserList";

function renderComponent() {
  const users = [
    { name: "jane", email: "jane@jane.com" },
    { name: "same", email: "same@same.com" },
  ];
  render(<UserList users={users} />);
  return {
    users,
  };
}

test("render one row per user", () => {
  renderComponent();
  const rows = within(screen.getByTestId("users")).getAllByRole("row");

  expect(rows).toHaveLength(2);
});

test("render the email and name of each user", () => {
  const { users } = renderComponent();
  for (let user of users) {
    const name = screen.getByRole("cell", { name: user.name });
    const email = screen.getByRole("cell", { name: user.email });
    expect(name).toBeInTheDocument();
    expect(email).toBeInTheDocument();
  }
});
