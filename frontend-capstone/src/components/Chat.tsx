"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";

export default function Chat() {
  const [isOpen, setIsOpen] = useState(false);

  const { messages, sendMessage, status, stop } = useChat();

  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [messages, isOpen]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const text = inputRef.current?.value.trim();

    if (!text || status !== "ready") {
      return;
    }

    sendMessage({
      text,
    });

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
          style={{
            position: "fixed",
            right: "24px",
            bottom: "24px",
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            border: "none",
            background: "#2563eb",
            color: "white",
            cursor: "pointer",
            boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            fontSize: "26px",
          }}
        >
          💬
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            right: "24px",
            bottom: "24px",
            width: "380px",
            maxWidth: "calc(100vw - 32px)",
            height: "560px",
            maxHeight: "calc(100vh - 48px)",
            background: "white",
            borderRadius: "18px",
            boxShadow: "0 15px 50px rgba(0,0,0,0.22)",
            border: "1px solid #e5e7eb",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 9999,
          }}
        >
          {/* Header */}
          <div
            style={{
              background: "#2563eb",
              color: "white",
              padding: "16px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "21px",
                }}
              >
                ✨
              </div>

              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                  }}
                >
                  AI Assistant
                </div>

                <div
                  style={{
                    fontSize: "12px",
                    opacity: 0.9,
                    marginTop: "2px",
                  }}
                >
                  ● Online
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close AI Assistant"
              style={{
                border: "none",
                background: "transparent",
                color: "white",
                fontSize: "24px",
                cursor: "pointer",
                width: "36px",
                height: "36px",
              }}
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "18px",
              background: "#f8fafc",
            }}
          >
            {messages.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "70px 20px 20px",
                  color: "#64748b",
                }}
              >
                <div
                  style={{
                    fontSize: "42px",
                    marginBottom: "14px",
                  }}
                >
                  ✨
                </div>

                <h3
                  style={{
                    margin: "0 0 8px",
                    color: "#1e293b",
                    fontSize: "18px",
                  }}
                >
                  How can I help?
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    lineHeight: 1.6,
                  }}
                >
                  Ask me anything and I&apos;ll do my best to help you.
                </p>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  display: "flex",
                  justifyContent:
                    message.role === "user"
                      ? "flex-end"
                      : "flex-start",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    maxWidth: "82%",
                    padding: "11px 14px",
                    borderRadius:
                      message.role === "user"
                        ? "16px 16px 4px 16px"
                        : "16px 16px 16px 4px",
                    background:
                      message.role === "user"
                        ? "#2563eb"
                        : "white",
                    color:
                      message.role === "user"
                        ? "white"
                        : "#1e293b",
                    boxShadow:
                      message.role === "assistant"
                        ? "0 1px 4px rgba(0,0,0,0.08)"
                        : "none",
                    fontSize: "14px",
                    lineHeight: 1.55,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {message.parts.map((part, index) => {
                    if (part.type === "text") {
                      return (
                        <span key={index}>
                          {part.text}
                        </span>
                      );
                    }

                    return null;
                  })}
                </div>
              </div>
            ))}

            {status === "submitted" && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding: "11px 15px",
                    borderRadius: "16px 16px 16px 4px",
                    color: "#64748b",
                    fontSize: "13px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  }}
                >
                  Thinking...
                </div>
              </div>
            )}

            {status === "streaming" && (
              <div
                style={{
                  fontSize: "12px",
                  color: "#64748b",
                  marginBottom: "8px",
                }}
              >
                Generating response...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            style={{
              padding: "12px",
              borderTop: "1px solid #e5e7eb",
              background: "white",
              display: "flex",
              gap: "8px",
            }}
          >
            <input
              ref={inputRef}
              disabled={status !== "ready"}
              placeholder="Type your message..."
              style={{
                flex: 1,
                minWidth: 0,
                border: "1px solid #d1d5db",
                borderRadius: "12px",
                padding: "11px 13px",
                outline: "none",
                fontSize: "14px",
              }}
            />

            {status === "streaming" ? (
              <button
                type="button"
                onClick={stop}
                style={{
                  border: "none",
                  borderRadius: "12px",
                  background: "#ef4444",
                  color: "white",
                  padding: "0 15px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={status !== "ready"}
                style={{
                  border: "none",
                  borderRadius: "12px",
                  background: "#2563eb",
                  color: "white",
                  padding: "0 16px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                ↑
              </button>
            )}
          </form>
        </div>
      )}
    </>
  );
}