import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { App } from "../App";

function renderApp(path = "/") {
  sessionStorage.setItem("studia:promo-seen", "1");
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

describe("landing", () => {
  it("menampilkan kartu mata kuliah yang sudah siap", () => {
    renderApp();
    expect(screen.getByRole("link", { name: "Buka Clean Code" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Buka SQA" })).toBeInTheDocument();
  });

  it("dari landing ke latihan pertama dalam dua klik", async () => {
    renderApp();
    await userEvent.click(screen.getByRole("link", { name: "Mulai Clean Code" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Mulai dari mana saja." })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("link", { name: "Mulai 10 soal" }));
    expect(await screen.findByText(/Soal 1 dari 10/)).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^[A-D]/ }).length).toBeGreaterThanOrEqual(2);
  });

  it("rute fitur yang tidak terdaftar menampilkan 404", async () => {
    renderApp("/SQA/latihan/coding");
    expect(await screen.findByRole("heading", { level: 1, name: /tidak ada/ })).toBeInTheDocument();
  });

  it("memakai alamat /cleancode dan /SQA", async () => {
    renderApp("/cleancode/materi");
    expect(await screen.findByRole("link", { name: "Beranda" })).toHaveAttribute("href", "/cleancode");
  });

  it("mengalihkan alamat lama dan salah huruf ke bentuk kanonis", async () => {
    renderApp("/clean-code/materi");
    expect(await screen.findByRole("link", { name: "Beranda" })).toHaveAttribute("href", "/cleancode");
  });

  it("mengalihkan /sqa ke /SQA", async () => {
    renderApp("/sqa/latihan/pg");
    expect(await screen.findByRole("link", { name: "Beranda" })).toHaveAttribute("href", "/SQA");
  });
});
