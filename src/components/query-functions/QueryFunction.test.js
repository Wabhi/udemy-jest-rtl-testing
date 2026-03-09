import { render, screen } from "@testing-library/react";
import QueryFunction from "./QueryFunction";

test("getBy, queryBy, findBy finding 0 elements", async () => {
  render(<QueryFunction />);
  expect(() => {
    screen.getByRole("textbox");
  }).toThrow();
  expect(screen.queryByRole("textbox")).toEqual(null);
  let errorThrow = false;
  try {
    await screen.findByRole("textbox");
  } catch (error) {
    errorThrow = true;
  }
  expect(errorThrow).toEqual(true);
});

test("getBy, queryBy, findBy finding 1 element", async () => {
  render(<QueryFunction />);
  expect(screen.getByRole("list")).toBeInTheDocument();
  expect(await screen.findByRole("list")).toBeInTheDocument();
});

test("getBy, QueryBy, findBy when finding >1 elements", async () => {
  expect(() => {
    screen.getByRole("listitem");
  }).toThrow();
  expect(screen.queryByRole("listitem")).toEqual(null);
  let errorThrow = false;
  try {
    await screen.findByRole("listitem");
  } catch (error) {
    errorThrow = true;
  }
  expect(errorThrow).toEqual(true);
});

test("getAllBy, queryAllBy, findAllBy", async () => {
  render(<QueryFunction />);
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
  expect(screen.queryAllByRole("listitem")).toHaveLength(3);
  expect(await screen.findAllByRole("listitem")).toHaveLength(3);
});

test("favor using getBy to prove an element exists", () => {
  render(<QueryFunction />);
  const elm = screen.getByRole("list");
  expect(elm).toBeInTheDocument();
});

test("favor queryBy when proving an element does not exist", () => {
  render(<QueryFunction />);
  const elm = screen.queryByRole("textbox");
  expect(elm).not.toBeInTheDocument();
});


