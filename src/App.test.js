import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = jest.fn();
});

test("edits a saved costume and confirms cancellation before deleting", () => {
  const key = "bday.xxxii.guests.v1";
  localStorage.setItem(key, JSON.stringify([{id:"test",person:"Ana",costume:"Lua"}]));
  render(<MemoryRouter initialEntries={["/read"]}><App /></MemoryRouter>);
  const click = text => fireEvent.click(screen.getByText(text));
  click("Editar");
  fireEvent.change(screen.getByDisplayValue("Lua"), {target:{value:"Sol"}});
  click("Salvar alterações");
  expect(JSON.parse(localStorage.getItem(key))[0].costume).toBe("Sol");
  click("Editar ou cancelar presença");
  click("Cancelar presença");
  click("Manter ingresso");
  expect(screen.getByDisplayValue("Sol")).toBeTruthy();
  click("Cancelar presença");
  click("Sim, cancelar presença");
  expect(localStorage.getItem(key)).toBe("[]");
});

test("keeps damaged data intact", () => {
  localStorage.setItem("bday.xxxii.guests.v1", "broken");
  render(<MemoryRouter><App /></MemoryRouter>);
  expect(screen.getByRole("alert")).toBeTruthy();
  expect(localStorage.getItem("bday.xxxii.guests.v1")).toBe("broken");
});