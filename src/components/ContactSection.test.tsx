import { fireEvent, render, screen } from "@testing-library/react";
import ContactSection from "./ContactSection";

const sendContactEmail = vi.hoisted(() => vi.fn());
vi.mock("@/app/actions/contact", () => ({ sendContactEmail }));

function fillAndSend() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ana" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ana@example.com" } });
  fireEvent.change(screen.getByLabelText("About"), { target: { value: "Advisory" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
  fireEvent.click(screen.getByRole("button", { name: "Send message" }));
}

describe("ContactSection", () => {
  beforeEach(() => sendContactEmail.mockReset());

  it("keeps the form closed until Get in touch is clicked", () => {
    const { container } = render(<ContactSection />);
    expect(container.querySelector("form")).not.toBeVisible();
    fireEvent.click(screen.getByRole("link", { name: /Get in touch/ }));
    expect(container.querySelector("form")).toBeVisible();
  });

  it("sends the topic and shows a sealed receipt after a successful send", async () => {
    sendContactEmail.mockResolvedValue({ success: true });
    render(<ContactSection defaultOpen />);
    fillAndSend();

    expect(await screen.findByText(/^Thanks, Ana\./)).toBeInTheDocument();
    expect(screen.getByRole("status").textContent).toMatch(/Sealed · 0x[0-9a-f]{4}…[0-9a-f]{4} · \d{2}:\d{2} Montreal/);
    const sent = sendContactEmail.mock.calls[0][0] as FormData;
    expect(sent.get("topic")).toBe("Advisory");
    expect(sent.get("email")).toBe("ana@example.com");
  });

  it("shows the error and no receipt when the send fails", async () => {
    sendContactEmail.mockResolvedValue({ success: false, error: "Rate limited" });
    render(<ContactSection defaultOpen />);
    fillAndSend();

    expect(await screen.findByRole("alert")).toHaveTextContent("Rate limited");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
  });

  it("does not send without a message", () => {
    render(<ContactSection defaultOpen />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ana@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(sendContactEmail).not.toHaveBeenCalled();
  });
});
