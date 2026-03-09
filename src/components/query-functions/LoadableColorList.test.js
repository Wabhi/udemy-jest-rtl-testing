import { render, screen } from "@testing-library/react";
import LoadableColorList from "./LoadableColorList";

test("favor findBy or findAllBy when data fetching", async () => {
  render(<LoadableColorList />);

  const elm = await screen.findAllByRole("listitem");

  expect(elm).toHaveLength(3);
});