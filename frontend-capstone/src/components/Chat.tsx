"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";

type WebsiteAnalysis = {
  success?: boolean;
  url?: string;
  title?: string;
  description?: string;
  keywords?: string[];
  titleLength?: number;
  descriptionLength?: number;
  hasTitle?: boolean;
  hasDescription?: boolean;
  hasKeywords?: boolean;
  error?: string;
};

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

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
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
            width: "420px",
            maxWidth: "calc(100vw - 32px)",
            height: "620px",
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
                  AI Website Analyzer
                </div>

                <div
                  style={{
                    fontSize: "12px",
                    opacity: 0.9,
                    marginTop: "2px",
                  }}
                >
                  ● AI analysis available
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
            {/* Empty State */}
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
                  🔎
                </div>

                <h3
                  style={{
                    margin: "0 0 8px",
                    color: "#1e293b",
                    fontSize: "18px",
                  }}
                >
                  Analyze a website
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    lineHeight: 1.6,
                  }}
                >
                  Ask me to analyze a website and I&apos;ll
                  inspect its SEO metadata.
                </p>

                <div
                  style={{
                    marginTop: "18px",
                    padding: "10px 12px",
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#475569",
                  }}
                >
                  Try:{" "}
                  <strong>
                    Analyze https://example.com
                  </strong>
                </div>
              </div>
            )}

            {/* Messages */}
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  display: "flex",
                  justifyContent:
                    message.role === "user"
                      ? "flex-end"
                      : "flex-start",
                  marginBottom: "14px",
                }}
              >
                <div
                  style={{
                    maxWidth: "92%",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {/* USER */}
                  {message.role === "user" && (
                    <div
                      style={{
                        padding: "11px 14px",
                        borderRadius: "16px 16px 4px 16px",
                        background: "#2563eb",
                        color: "white",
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
                  )}

                  {/* ASSISTANT */}
                  {message.role === "assistant" && (
                    <>
                      {message.parts.map((part, index) => {
                        {/* Normal text */}
                        if (part.type === "text") {
                          return (
                            <div
                              key={index}
                              style={{
                                padding: "11px 14px",
                                borderRadius:
                                  "16px 16px 16px 4px",
                                background: "white",
                                color: "#1e293b",
                                boxShadow:
                                  "0 1px 4px rgba(0,0,0,0.08)",
                                fontSize: "14px",
                                lineHeight: 1.55,
                                whiteSpace: "pre-wrap",
                              }}
                            >
                              {part.text}
                            </div>
                          );
                        }

                        /*
                         * FE-07 TOOL:
                         * analyzeWebsite
                         */
                        if (
                          part.type ===
                          "tool-analyzeWebsite"
                        ) {
                          {/* 1. INPUT STREAMING */}
                          if (
                            part.state ===
                            "input-streaming"
                          ) {
                            return (
                              <div
                                key={index}
                                style={{
                                  background: "#eff6ff",
                                  border:
                                    "1px solid #bfdbfe",
                                  borderRadius: "14px",
                                  padding: "14px 15px",
                                  color: "#1d4ed8",
                                  fontSize: "13px",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "10px",
                                }}
                              >
                                <div
                                  style={{
                                    width: "28px",
                                    height: "28px",
                                    borderRadius: "50%",
                                    background: "#dbeafe",
                                    display: "flex",
                                    alignItems:
                                      "center",
                                    justifyContent:
                                      "center",
                                    fontSize: "15px",
                                  }}
                                >
                                  🔄
                                </div>

                                <div>
                                  <strong>
                                    Preparing website
                                    analysis...
                                  </strong>

                                  <div
                                    style={{
                                      fontSize: "11px",
                                      marginTop: "3px",
                                      opacity: 0.75,
                                    }}
                                  >
                                    Preparing the
                                    website URL for
                                    analysis
                                  </div>
                                </div>
                              </div>
                            );
                          }

                          {/* 2. INPUT AVAILABLE */}
                          if (
                            part.state ===
                            "input-available"
                          ) {
                            const input =
                              part.input as {
                                url?: string;
                              };

                            return (
                              <div
                                key={index}
                                style={{
                                  background: "#fffbeb",
                                  border:
                                    "1px solid #fde68a",
                                  borderRadius: "14px",
                                  padding: "14px 15px",
                                  color: "#92400e",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems:
                                      "center",
                                    gap: "9px",
                                    fontWeight: 700,
                                    fontSize: "13px",
                                    marginBottom:
                                      "7px",
                                  }}
                                >
                                  <span>🌐</span>
                                  Website analysis
                                  started
                                </div>

                                <div
                                  style={{
                                    fontSize: "11px",
                                    color: "#a16207",
                                    wordBreak:
                                      "break-word",
                                  }}
                                >
                                  Target:{" "}
                                  {input?.url ||
                                    "Website URL"}
                                </div>

                                <div
                                  style={{
                                    marginTop: "9px",
                                    fontSize: "11px",
                                    color: "#92400e",
                                  }}
                                >
                                  Fetching page metadata...
                                </div>
                              </div>
                            );
                          }

                          {/* 3. OUTPUT AVAILABLE */}
                          if (
                            part.state ===
                            "output-available"
                          ) {
                            const output =
                              part.output as WebsiteAnalysis;

                            if (!output?.success) {
                              return (
                                <div
                                  key={index}
                                  style={{
                                    background:
                                      "#fef2f2",
                                    border:
                                      "1px solid #fecaca",
                                    borderRadius:
                                      "14px",
                                    padding:
                                      "14px 15px",
                                    color: "#991b1b",
                                  }}
                                >
                                  <strong>
                                    ⚠️ Analysis failed
                                  </strong>

                                  <div
                                    style={{
                                      marginTop: "6px",
                                      fontSize: "12px",
                                    }}
                                  >
                                    {output?.error ||
                                      "The website could not be analyzed."}
                                  </div>
                                </div>
                              );
                            }

                            return (
                              <div
                                key={index}
                                style={{
                                  background: "white",
                                  border:
                                    "1px solid #dbeafe",
                                  borderRadius: "16px",
                                  padding: "16px",
                                  boxShadow:
                                    "0 4px 16px rgba(37,99,235,0.08)",
                                }}
                              >
                                {/* Card header */}
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems:
                                      "flex-start",
                                    justifyContent:
                                      "space-between",
                                    gap: "12px",
                                    marginBottom:
                                      "14px",
                                  }}
                                >
                                  <div
                                    style={{
                                      minWidth: 0,
                                    }}
                                  >
                                    <div
                                      style={{
                                        fontSize:
                                          "11px",
                                        fontWeight: 700,
                                        color:
                                          "#2563eb",
                                        letterSpacing:
                                          "0.06em",
                                        marginBottom:
                                          "4px",
                                      }}
                                    >
                                      WEBSITE ANALYSIS
                                    </div>

                                    <div
                                      style={{
                                        fontSize:
                                          "16px",
                                        fontWeight: 700,
                                        color:
                                          "#1e293b",
                                        wordBreak:
                                          "break-word",
                                      }}
                                    >
                                      {output.title ||
                                        "Untitled Website"}
                                    </div>

                                    <div
                                      style={{
                                        marginTop:
                                          "4px",
                                        fontSize:
                                          "11px",
                                        color:
                                          "#64748b",
                                        wordBreak:
                                          "break-word",
                                      }}
                                    >
                                      {output.url}
                                    </div>
                                  </div>

                                  {/* Status badge */}
                                  <div
                                    style={{
                                      flexShrink: 0,
                                      padding:
                                        "6px 9px",
                                      borderRadius:
                                        "999px",
                                      background:
                                        "#ecfdf5",
                                      color:
                                        "#047857",
                                      fontSize:
                                        "10px",
                                      fontWeight: 700,
                                    }}
                                  >
                                    ✓ Analyzed
                                  </div>
                                </div>

                                {/* Description */}
                                <div
                                  style={{
                                    background:
                                      "#f8fafc",
                                    borderRadius:
                                      "10px",
                                    padding: "11px",
                                    marginBottom:
                                      "12px",
                                  }}
                                >
                                  <div
                                    style={{
                                      fontSize:
                                        "11px",
                                      fontWeight: 700,
                                      color:
                                        "#334155",
                                      marginBottom:
                                        "5px",
                                    }}
                                  >
                                    Meta Description
                                  </div>

                                  <div
                                    style={{
                                      fontSize:
                                        "12px",
                                      lineHeight: 1.5,
                                      color:
                                        "#64748b",
                                    }}
                                  >
                                    {output.description ||
                                      "No meta description found."}
                                  </div>
                                </div>

                                {/* SEO checks */}
                                <div
                                  style={{
                                    display: "grid",
                                    gridTemplateColumns:
                                      "repeat(3, 1fr)",
                                    gap: "7px",
                                    marginBottom:
                                      "13px",
                                  }}
                                >
                                  <div
                                    style={{
                                      padding: "9px",
                                      borderRadius:
                                        "10px",
                                      background:
                                        output.hasTitle
                                          ? "#ecfdf5"
                                          : "#fef2f2",
                                      border:
                                        output.hasTitle
                                          ? "1px solid #bbf7d0"
                                          : "1px solid #fecaca",
                                      textAlign:
                                        "center",
                                    }}
                                  >
                                    <div
                                      style={{
                                        fontSize:
                                          "15px",
                                      }}
                                    >
                                      {output.hasTitle
                                        ? "✓"
                                        : "×"}
                                    </div>

                                    <div
                                      style={{
                                        fontSize:
                                          "10px",
                                        fontWeight: 700,
                                        color:
                                          "#475569",
                                      }}
                                    >
                                      Title
                                    </div>
                                  </div>

                                  <div
                                    style={{
                                      padding: "9px",
                                      borderRadius:
                                        "10px",
                                      background:
                                        output.hasDescription
                                          ? "#ecfdf5"
                                          : "#fef2f2",
                                      border:
                                        output.hasDescription
                                          ? "1px solid #bbf7d0"
                                          : "1px solid #fecaca",
                                      textAlign:
                                        "center",
                                    }}
                                  >
                                    <div
                                      style={{
                                        fontSize:
                                          "15px",
                                      }}
                                    >
                                      {output.hasDescription
                                        ? "✓"
                                        : "×"}
                                    </div>

                                    <div
                                      style={{
                                        fontSize:
                                          "10px",
                                        fontWeight: 700,
                                        color:
                                          "#475569",
                                      }}
                                    >
                                      Description
                                    </div>
                                  </div>

                                  <div
                                    style={{
                                      padding: "9px",
                                      borderRadius:
                                        "10px",
                                      background:
                                        output.hasKeywords
                                          ? "#ecfdf5"
                                          : "#fef2f2",
                                      border:
                                        output.hasKeywords
                                          ? "1px solid #bbf7d0"
                                          : "1px solid #fecaca",
                                      textAlign:
                                        "center",
                                    }}
                                  >
                                    <div
                                      style={{
                                        fontSize:
                                          "15px",
                                      }}
                                    >
                                      {output.hasKeywords
                                        ? "✓"
                                        : "×"}
                                    </div>

                                    <div
                                      style={{
                                        fontSize:
                                          "10px",
                                        fontWeight: 700,
                                        color:
                                          "#475569",
                                      }}
                                    >
                                      Keywords
                                    </div>
                                  </div>
                                </div>

                                {/* Metadata details */}
                                <div
                                  style={{
                                    borderTop:
                                      "1px solid #e2e8f0",
                                    paddingTop:
                                      "12px",
                                  }}
                                >
                                  <div
                                    style={{
                                      fontSize:
                                        "11px",
                                      fontWeight: 700,
                                      color:
                                        "#334155",
                                      marginBottom:
                                        "7px",
                                    }}
                                  >
                                    Metadata details
                                  </div>

                                  <div
                                    style={{
                                      display: "flex",
                                      justifyContent:
                                        "space-between",
                                      fontSize:
                                        "11px",
                                      color:
                                        "#64748b",
                                      marginBottom:
                                        "5px",
                                    }}
                                  >
                                    <span>
                                      Title length
                                    </span>

                                    <strong
                                      style={{
                                        color:
                                          "#334155",
                                      }}
                                    >
                                      {output.titleLength ??
                                        0}{" "}
                                      characters
                                    </strong>
                                  </div>

                                  <div
                                    style={{
                                      display: "flex",
                                      justifyContent:
                                        "space-between",
                                      fontSize:
                                        "11px",
                                      color:
                                        "#64748b",
                                    }}
                                  >
                                    <span>
                                      Description length
                                    </span>

                                    <strong
                                      style={{
                                        color:
                                          "#334155",
                                      }}
                                    >
                                      {output.descriptionLength ??
                                        0}{" "}
                                      characters
                                    </strong>
                                  </div>
                                </div>

                                {/* Keywords */}
                                {output.keywords &&
                                  output.keywords
                                    .length >
                                    0 && (
                                    <div
                                      style={{
                                        marginTop:
                                          "13px",
                                      }}
                                    >
                                      <div
                                        style={{
                                          fontSize:
                                            "11px",
                                          fontWeight:
                                            700,
                                          color:
                                            "#334155",
                                          marginBottom:
                                            "7px",
                                        }}
                                      >
                                        Keywords
                                      </div>

                                      <div
                                        style={{
                                          display:
                                            "flex",
                                          flexWrap:
                                            "wrap",
                                          gap: "5px",
                                        }}
                                      >
                                        {output.keywords.map(
                                          (
                                            keyword,
                                            keywordIndex
                                          ) => (
                                            <span
                                              key={
                                                keywordIndex
                                              }
                                              style={{
                                                padding:
                                                  "4px 7px",
                                                borderRadius:
                                                  "999px",
                                                background:
                                                  "#eff6ff",
                                                color:
                                                  "#1d4ed8",
                                                fontSize:
                                                  "10px",
                                              }}
                                            >
                                              {keyword}
                                            </span>
                                          )
                                        )}
                                      </div>
                                    </div>
                                  )}
                              </div>
                            );
                          }

                          {/* 4. OUTPUT ERROR */}
                          if (
                            part.state ===
                            "output-error"
                          ) {
                            return (
                              <div
                                key={index}
                                style={{
                                  background:
                                    "#fef2f2",
                                  border:
                                    "1px solid #fecaca",
                                  borderRadius: "14px",
                                  padding: "15px",
                                  color: "#991b1b",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems:
                                      "center",
                                    gap: "9px",
                                    fontWeight: 700,
                                    fontSize: "13px",
                                    marginBottom:
                                      "6px",
                                  }}
                                >
                                  <span>⚠️</span>
                                  Tool execution failed
                                </div>

                                <div
                                  style={{
                                    fontSize: "11px",
                                    lineHeight: 1.5,
                                    color: "#b91c1c",
                                  }}
                                >
                                  The website analysis
                                  tool could not complete
                                  the request. Please check
                                  the URL and try again.
                                </div>
                              </div>
                            );
                          }
                        }

                        return null;
                      })}
                    </>
                  )}
                </div>
              </div>
            ))}

            {/* Thinking */}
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
                    borderRadius:
                      "16px 16px 16px 4px",
                    color: "#64748b",
                    fontSize: "13px",
                    boxShadow:
                      "0 1px 4px rgba(0,0,0,0.08)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>✨</span>
                  Thinking...
                </div>
              </div>
            )}

            {/* Streaming */}
            {status === "streaming" && (
              <div
                style={{
                  fontSize: "12px",
                  color: "#64748b",
                  marginBottom: "8px",
                  paddingLeft: "4px",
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
              placeholder="Ask me to analyze a website..."
              aria-label="Message"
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
                aria-label="Stop response"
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
                aria-label="Send message"
                style={{
                  border: "none",
                  borderRadius: "12px",
                  background:
                    status === "ready"
                      ? "#2563eb"
                      : "#94a3b8",
                  color: "white",
                  padding: "0 16px",
                  cursor:
                    status === "ready"
                      ? "pointer"
                      : "not-allowed",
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