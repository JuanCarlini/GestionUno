import { describe, it, expect } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { LoginForm } from "./login-form"

describe("LoginForm", () => {
  it("el botón del ojo muestra y oculta la contraseña", () => {
    render(<LoginForm />)
    const input = screen.getByLabelText("Contraseña")
    expect(input.getAttribute("type")).toBe("password")

    fireEvent.click(screen.getByRole("button", { name: "Mostrar contraseña" }))
    expect(input.getAttribute("type")).toBe("text")

    fireEvent.click(screen.getByRole("button", { name: "Ocultar contraseña" }))
    expect(input.getAttribute("type")).toBe("password")
  })
})
