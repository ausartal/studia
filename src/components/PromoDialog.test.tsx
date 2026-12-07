import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PromoDialog } from "./PromoDialog";

describe("PromoDialog", () => {
  it("muncul pada kunjungan pertama dalam sesi", () => {
    render(<PromoDialog />);
    expect(screen.getByRole("dialog", { name: "SCRIPTA Team" })).toBeVisible();
  });

  it("tidak muncul lagi bila sudah ditutup di sesi ini", () => {
    sessionStorage.setItem("studia:promo-seen", "1");
    render(<PromoDialog />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("menandai sesi saat ditutup lewat tombol", async () => {
    render(<PromoDialog />);
    await userEvent.click(screen.getByRole("button", { name: "Lanjut ke Studia" }));
    expect(sessionStorage.getItem("studia:promo-seen")).toBe("1");
  });
});
