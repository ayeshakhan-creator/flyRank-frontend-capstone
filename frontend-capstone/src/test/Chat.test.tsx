import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Chat from "../components/Chat";

const mockSendMessage = vi.fn();
const mockStop = vi.fn();
const mockRegenerate = vi.fn();

vi.mock("@ai-sdk/react", () => ({
  useChat: () => ({
    messages: [],
    sendMessage: mockSendMessage,
    status: "ready",
    stop: mockStop,
    error: undefined,
    regenerate: mockRegenerate,
  }),
}));

describe("Chat component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  async function openChat() {
    const user = userEvent.setup();

    render(<Chat />);

    const openButton = screen.getByRole("button", {
      name: /open ai website analyzer/i,
    });

    await user.click(openButton);

    return user;
  }

  it("opens the chat interface", async () => {
    await openChat();

    expect(
      screen.getByPlaceholderText(/analyze a website/i)
    ).toBeInTheDocument();
  });

  it("renders the send button after opening chat", async () => {
    await openChat();

    expect(
      screen.getByRole("button", {
        name: /send message/i,
      })
    ).toBeInTheDocument();
  });

  it("disables send button when input is empty", async () => {
    await openChat();

    expect(
      screen.getByRole("button", {
        name: /send message/i,
      })
    ).toBeDisabled();
  });

  it("allows the user to enter a website message", async () => {
    const user = await openChat();

    const input = screen.getByRole("textbox", {
      name: /website analysis message/i,
    });

    await user.type(
      input,
      "Analyze https://example.com"
    );

    expect(input).toHaveValue(
      "Analyze https://example.com"
    );
  });

  it("sends a message when the form is submitted", async () => {
    const user = await openChat();

    const input = screen.getByRole("textbox", {
      name: /website analysis message/i,
    });

    await user.type(
      input,
      "Analyze https://example.com"
    );

    await user.click(
      screen.getByRole("button", {
        name: /send message/i,
      })
    );

    expect(mockSendMessage).toHaveBeenCalledWith({
      text: "Analyze https://example.com",
    });
  });

  it("does not send an empty message", async () => {
    const user = await openChat();

    const sendButton = screen.getByRole("button", {
      name: /send message/i,
    });

    expect(sendButton).toBeDisabled();

    expect(mockSendMessage).not.toHaveBeenCalled();
  });
});