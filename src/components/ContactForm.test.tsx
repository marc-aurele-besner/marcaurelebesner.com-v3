import { fireEvent, render, screen } from "@testing-library/react";
import ContactForm from "./ContactForm";

const sendContactEmail = vi.hoisted(() => vi.fn());
vi.mock("@/app/actions/contact", () => ({ sendContactEmail }));

function fillAndSubmit() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ana" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ana@example.com" } });
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
  fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
}

describe("ContactForm", () => {
  beforeEach(() => sendContactEmail.mockReset());

  it("shows a sealed receipt with a hash of the message after a successful send", async () => {
    sendContactEmail.mockResolvedValue({ success: true });
    render(<ContactForm />);
    fillAndSubmit();

    expect(await screen.findByText("Message sent! I'll get back to you soon.")).toBeInTheDocument();
    expect(screen.getByText(/^Sealed · 0x[0-9a-f]{4}…[0-9a-f]{4} · \d{2}:\d{2} Montreal$/)).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("shows the error and keeps the text when the send fails", async () => {
    sendContactEmail.mockResolvedValue({ success: false, error: "Rate limited" });
    render(<ContactForm />);
    fillAndSubmit();

    expect(await screen.findByText("Rate limited")).toBeInTheDocument();
    expect(screen.queryByText(/^Sealed ·/)).not.toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
  });
});
