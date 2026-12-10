import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

afterEach(cleanup);

describe("Button bileşeni", () => {
  it("buton olarak varsayılan özellikleriyle render ediliyor mu?", () => {
    render(<Button>Kaydet</Button>);

    expect(screen.getByRole("button", { name: "Kaydet" })).toHaveAttribute("type", "button");
  });

  it("tıklanınca onClick çağrılıyor mu?", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Kaydet</Button>);

    fireEvent.click(screen.getByRole("button", { name: "Kaydet" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("variant, size ve outline stillerini uyguluyor mu?", () => {
    render(
      <Button variant="danger" size="lg" outline>
        Sil
      </Button>,
    );

    expect(screen.getByRole("button", { name: "Sil" })).toHaveClass(
      "border-danger",
      "text-danger",
      "h-10",
      "px-6",
    );
  });

  it("sol ve sağ simgeleri render ediyor mu?", () => {
    render(
      <Button leftIcon="save" rightIcon="arrow-right">
        Kaydet
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Kaydet" });
    const icons = button.querySelectorAll("svg");

    expect(icons).toHaveLength(2);
    expect(icons[0]).toHaveAttribute("aria-hidden", "true");
    expect(icons[1]).toHaveAttribute("aria-hidden", "true");
  });

  it("yüklenirken spinner ve yüklenme metnini gösterip butonu devre dışı işaretliyor mu?", () => {
    render(
      <Button isLoading loadingText="Yükleniyor...">
        Kaydet
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Yükleniyor..." });

    expect(screen.getByRole("status")).toHaveTextContent("Yükleniyor...");
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveAttribute("aria-disabled", "true");
    expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("yüklenirken onClick çağrılmıyor mu?", () => {
    const onClick = vi.fn();
    render(
      <Button isLoading onClick={onClick}>
        Kaydet
      </Button>,
    );

    fireEvent.click(screen.getByRole("button"));

    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Loading");
  });

  it("devre dışıyken onClick çağrılmıyor mu?", () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Kaydet
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Kaydet" });
    fireEvent.click(button);

    expect(button).toBeDisabled();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("özel sınıfı, HTML özelliklerini ve ref'i aktarıyor mu?", () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} className="özel-sınıf" data-testid="kaydet" type="submit">
        Kaydet
      </Button>,
    );
    const button = screen.getByTestId("kaydet");

    expect(button).toHaveClass("özel-sınıf");
    expect(button).toHaveAttribute("type", "submit");
    expect(ref.current).toBe(button);
  });
});
