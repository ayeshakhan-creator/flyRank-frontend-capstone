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
  const [inputValue, setInputValue] = useState("");

  const {
    messages,
    sendMessage,
    status,
    stop,
    error,
    regenerate,
  } = useChat();

  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isBusy =
    status === "submitted" || status === "streaming";

  /* =========================================================
     AUTO SCROLL
  ========================================================= */

  useEffect(() => {
    if (!isOpen) return;

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, status, isOpen]);

  /* =========================================================
     FOCUS INPUT WHEN CHAT OPENS
  ========================================================= */

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 150);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  /* =========================================================
     SUBMIT
  ========================================================= */

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const text = inputValue.trim();

    // Empty input edge case
    if (!text) {
      inputRef.current?.focus();
      return;
    }

    // Prevent duplicate requests
    if (isBusy) {
      return;
    }

    sendMessage({
      text,
    });

    setInputValue("");

    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  /* =========================================================
     EXAMPLE PROMPT
  ========================================================= */

  const handleExamplePrompt = () => {
    setInputValue("Analyze https://example.com");

    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  /* =========================================================
     RETRY
  ========================================================= */

  const handleRetry = () => {
    if (isBusy) return;

    regenerate();
  };

  /* =========================================================
     CLOSE CHAT
  ========================================================= */

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* =====================================================
          FLOATING BUTTON
      ===================================================== */}

      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Website Analyzer"
          title="Open AI Website Analyzer"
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
            boxShadow:
              "0 8px 25px rgba(0,0,0,0.2)",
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

      {/* =====================================================
          CHAT WINDOW
      ===================================================== */}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AI Website Analyzer"
          style={{
            position: "fixed",
            right: "24px",
            bottom: "24px",
            width: "420px",
            maxWidth: "calc(100vw - 24px)",
            height: "620px",
            maxHeight:
              "calc(100dvh - 32px)",
            background: "white",
            borderRadius: "18px",
            boxShadow:
              "0 15px 50px rgba(0,0,0,0.22)",
            border: "1px solid #e5e7eb",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 9999,
          }}
        >
          {/* =================================================
              HEADER
          ================================================= */}

          <header
            style={{
              background: "#2563eb",
              color: "white",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                minWidth: 0,
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  width: "40px",
                  height: "40px",
                  minWidth: "40px",
                  borderRadius: "50%",
                  background:
                    "rgba(255,255,255,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                }}
              >
                ✨
              </div>

              <div
                style={{
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "15px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  AI Website Analyzer
                </div>

                <div
                  style={{
                    fontSize: "11px",
                    opacity: 0.9,
                    marginTop: "2px",
                  }}
                >
                  ● AI analysis available
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close AI Website Analyzer"
              title="Close"
              style={{
                border: "none",
                background: "transparent",
                color: "white",
                fontSize: "24px",
                cursor: "pointer",
                width: "36px",
                height: "36px",
                flexShrink: 0,
              }}
            >
              ×
            </button>
          </header>

          {/* =================================================
              MESSAGES
          ================================================= */}

          <main
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: "auto",
              padding: "16px",
              background: "#f8fafc",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {/* =================================================
                GLOBAL API / NETWORK ERROR
            ================================================= */}

            {error && (
              <div
                role="alert"
                aria-live="assertive"
                style={{
                  background: "#fef2f2",
                  border:
                    "1px solid #fecaca",
                  borderRadius: "14px",
                  padding: "14px",
                  marginBottom: "14px",
                  color: "#991b1b",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "9px",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      fontSize: "18px",
                    }}
                  >
                    ⚠️
                  </span>

                  <div
                    style={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: "13px",
                        marginBottom: "5px",
                      }}
                    >
                      Response failed
                    </div>

                    <div
                      style={{
                        fontSize: "11px",
                        lineHeight: 1.5,
                        color: "#b91c1c",
                      }}
                    >
                      The AI response was interrupted.
                      This may be caused by a network
                      problem, API error, or temporary
                      service issue.
                    </div>

                    <button
                      type="button"
                      onClick={handleRetry}
                      disabled={isBusy}
                      style={{
                        marginTop: "10px",
                        border: "none",
                        borderRadius: "9px",
                        background: "#dc2626",
                        color: "white",
                        padding: "8px 12px",
                        fontSize: "11px",
                        fontWeight: 700,
                        cursor: isBusy
                          ? "not-allowed"
                          : "pointer",
                        opacity: isBusy ? 0.6 : 1,
                      }}
                    >
                      ↻ Retry failed response
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* =================================================
                FIRST RUN EMPTY STATE
            ================================================= */}

            {messages.length === 0 &&
              !error && (
                <div
                  style={{
                    textAlign: "center",
                    padding:
                      "55px 14px 24px",
                    color: "#64748b",
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      fontSize: "42px",
                      marginBottom: "12px",
                    }}
                  >
                    🔎
                  </div>

                  <h3
                    style={{
                      margin:
                        "0 0 8px",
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
                    Enter a website URL and
                    I&apos;ll analyze its SEO
                    metadata.
                  </p>

                  <button
                    type="button"
                    onClick={
                      handleExamplePrompt
                    }
                    style={{
                      marginTop: "18px",
                      width: "100%",
                      maxWidth: "300px",
                      padding: "11px 13px",
                      background: "white",
                      border:
                        "1px solid #bfdbfe",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#1d4ed8",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <strong>
                      Try an example →
                    </strong>

                    <div
                      style={{
                        marginTop: "4px",
                        color: "#64748b",
                        fontWeight: 400,
                      }}
                    >
                      Analyze
                      https://example.com
                    </div>
                  </button>
                </div>
              )}

            {/* =================================================
                MESSAGES
            ================================================= */}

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
                    maxWidth: "94%",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {/* USER */}

                  {message.role === "user" && (
                    <div
                      style={{
                        padding:
                          "10px 13px",
                        borderRadius:
                          "16px 16px 4px 16px",
                        background: "#2563eb",
                        color: "white",
                        fontSize: "14px",
                        lineHeight: 1.55,
                        whiteSpace:
                          "pre-wrap",
                        wordBreak:
                          "break-word",
                      }}
                    >
                      {message.parts.map(
                        (part, index) => {
                          if (
                            part.type ===
                            "text"
                          ) {
                            return (
                              <span
                                key={index}
                              >
                                {part.text}
                              </span>
                            );
                          }

                          return null;
                        }
                      )}
                    </div>
                  )}

                  {/* ASSISTANT */}

                  {message.role ===
                    "assistant" && (
                    <>
                      {message.parts.map(
                        (part, index) => {
                          {/* ===============================
                              NORMAL TEXT
                          ================================ */}

                          if (
                            part.type ===
                            "text"
                          ) {
                            return (
                              <div
                                key={index}
                                style={{
                                  padding:
                                    "11px 14px",
                                  borderRadius:
                                    "16px 16px 16px 4px",
                                  background:
                                    "white",
                                  color:
                                    "#1e293b",
                                  boxShadow:
                                    "0 1px 4px rgba(0,0,0,0.08)",
                                  fontSize:
                                    "14px",
                                  lineHeight:
                                    1.55,
                                  whiteSpace:
                                    "pre-wrap",
                                  wordBreak:
                                    "break-word",
                                }}
                              >
                                {part.text}
                              </div>
                            );
                          }

                          {/* ===============================
                              WEBSITE ANALYSIS TOOL
                          ================================ */}

                          if (
                            part.type ===
                            "tool-analyzeWebsite"
                          ) {
                            {/* INPUT STREAMING */}

                            if (
                              part.state ===
                              "input-streaming"
                            ) {
                              return (
                                <div
                                  key={index}
                                  aria-live="polite"
                                  style={{
                                    background:
                                      "#eff6ff",
                                    border:
                                      "1px solid #bfdbfe",
                                    borderRadius:
                                      "14px",
                                    padding:
                                      "14px",
                                    color:
                                      "#1d4ed8",
                                    display:
                                      "flex",
                                    alignItems:
                                      "center",
                                    gap: "10px",
                                  }}
                                >
                                  <div
                                    aria-hidden="true"
                                    style={{
                                      width:
                                        "28px",
                                      height:
                                        "28px",
                                      borderRadius:
                                        "50%",
                                      background:
                                        "#dbeafe",
                                      display:
                                        "flex",
                                      alignItems:
                                        "center",
                                      justifyContent:
                                        "center",
                                    }}
                                  >
                                    🔄
                                  </div>

                                  <div>
                                    <strong>
                                      Preparing analysis...
                                    </strong>

                                    <div
                                      style={{
                                        fontSize:
                                          "11px",
                                        marginTop:
                                          "3px",
                                        opacity:
                                          0.75,
                                      }}
                                    >
                                      Preparing
                                      the website
                                      URL
                                    </div>
                                  </div>
                                </div>
                              );
                            }

                            {/* INPUT AVAILABLE */}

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
                                  aria-live="polite"
                                  style={{
                                    background:
                                      "#fffbeb",
                                    border:
                                      "1px solid #fde68a",
                                    borderRadius:
                                      "14px",
                                    padding:
                                      "14px",
                                    color:
                                      "#92400e",
                                  }}
                                >
                                  <div
                                    style={{
                                      fontWeight:
                                        700,
                                      fontSize:
                                        "13px",
                                      marginBottom:
                                        "7px",
                                    }}
                                  >
                                    🌐 Website
                                    analysis started
                                  </div>

                                  <div
                                    style={{
                                      fontSize:
                                        "11px",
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
                                      marginTop:
                                        "8px",
                                      fontSize:
                                        "11px",
                                    }}
                                  >
                                    Fetching page
                                    metadata...
                                  </div>
                                </div>
                              );
                            }

                            {/* OUTPUT AVAILABLE */}

                            if (
                              part.state ===
                              "output-available"
                            ) {
                              const output =
                                part.output as WebsiteAnalysis;

                              {/* TOOL FAILURE */}

                              if (
                                !output?.success
                              ) {
                                return (
                                  <div
                                    key={index}
                                    role="alert"
                                    style={{
                                      background:
                                        "#fef2f2",
                                      border:
                                        "1px solid #fecaca",
                                      borderRadius:
                                        "14px",
                                      padding:
                                        "14px",
                                      color:
                                        "#991b1b",
                                    }}
                                  >
                                    <div
                                      style={{
                                        fontWeight:
                                          700,
                                        fontSize:
                                          "13px",
                                      }}
                                    >
                                      ⚠️ Analysis
                                      failed
                                    </div>

                                    <div
                                      style={{
                                        marginTop:
                                          "6px",
                                        fontSize:
                                          "12px",
                                        lineHeight:
                                          1.5,
                                      }}
                                    >
                                      {output.error ||
                                        "The website could not be analyzed."}
                                    </div>

                                    <button
                                      type="button"
                                      onClick={
                                        handleRetry
                                      }
                                      disabled={
                                        isBusy
                                      }
                                      style={{
                                        marginTop:
                                          "10px",
                                        border:
                                          "none",
                                        borderRadius:
                                          "9px",
                                        background:
                                          "#dc2626",
                                        color:
                                          "white",
                                        padding:
                                          "8px 12px",
                                        fontSize:
                                          "11px",
                                        fontWeight:
                                          700,
                                        cursor:
                                          isBusy
                                            ? "not-allowed"
                                            : "pointer",
                                      }}
                                    >
                                      ↻ Try again
                                    </button>
                                  </div>
                                );
                              }

                              {/* SUCCESS */}

                              return (
                                <div
                                  key={index}
                                  style={{
                                    background:
                                      "white",
                                    border:
                                      "1px solid #dbeafe",
                                    borderRadius:
                                      "16px",
                                    padding:
                                      "15px",
                                    boxShadow:
                                      "0 4px 16px rgba(37,99,235,0.08)",
                                  }}
                                >
                                  {/* HEADER */}

                                  <div
                                    style={{
                                      display:
                                        "flex",
                                      alignItems:
                                        "flex-start",
                                      justifyContent:
                                        "space-between",
                                      gap: "10px",
                                      marginBottom:
                                        "13px",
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
                                            "10px",
                                          fontWeight:
                                            700,
                                          color:
                                            "#2563eb",
                                          letterSpacing:
                                            "0.06em",
                                        }}
                                      >
                                        WEBSITE
                                        ANALYSIS
                                      </div>

                                      <div
                                        style={{
                                          marginTop:
                                            "4px",
                                          fontSize:
                                            "16px",
                                          fontWeight:
                                            700,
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

                                    <div
                                      style={{
                                        flexShrink: 0,
                                        padding:
                                          "5px 8px",
                                        borderRadius:
                                          "999px",
                                        background:
                                          "#ecfdf5",
                                        color:
                                          "#047857",
                                        fontSize:
                                          "9px",
                                        fontWeight:
                                          700,
                                      }}
                                    >
                                      ✓ Analyzed
                                    </div>
                                  </div>

                                  {/* DESCRIPTION */}

                                  <div
                                    style={{
                                      background:
                                        "#f8fafc",
                                      borderRadius:
                                        "10px",
                                      padding:
                                        "11px",
                                      marginBottom:
                                        "12px",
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
                                          "5px",
                                      }}
                                    >
                                      Meta Description
                                    </div>

                                    <div
                                      style={{
                                        fontSize:
                                          "12px",
                                        lineHeight:
                                          1.5,
                                        color:
                                          "#64748b",
                                      }}
                                    >
                                      {output.description ||
                                        "No meta description found."}
                                    </div>
                                  </div>

                                  {/* SEO CHECKS */}

                                  <div
                                    style={{
                                      display:
                                        "grid",
                                      gridTemplateColumns:
                                        "repeat(3, minmax(0, 1fr))",
                                      gap: "6px",
                                      marginBottom:
                                        "13px",
                                    }}
                                  >
                                    {[
                                      {
                                        label:
                                          "Title",
                                        valid:
                                          output.hasTitle,
                                      },
                                      {
                                        label:
                                          "Description",
                                        valid:
                                          output.hasDescription,
                                      },
                                      {
                                        label:
                                          "Keywords",
                                        valid:
                                          output.hasKeywords,
                                      },
                                    ].map(
                                      (check) => (
                                        <div
                                          key={
                                            check.label
                                          }
                                          style={{
                                            padding:
                                              "8px 4px",
                                            borderRadius:
                                              "9px",
                                            background:
                                              check.valid
                                                ? "#ecfdf5"
                                                : "#fef2f2",
                                            border:
                                              check.valid
                                                ? "1px solid #bbf7d0"
                                                : "1px solid #fecaca",
                                            textAlign:
                                              "center",
                                          }}
                                        >
                                          <div
                                            aria-hidden="true"
                                            style={{
                                              fontSize:
                                                "14px",
                                            }}
                                          >
                                            {check.valid
                                              ? "✓"
                                              : "×"}
                                          </div>

                                          <div
                                            style={{
                                              fontSize:
                                                "9px",
                                              fontWeight:
                                                700,
                                              color:
                                                "#475569",
                                            }}
                                          >
                                            {
                                              check.label
                                            }
                                          </div>
                                        </div>
                                      )
                                    )}
                                  </div>

                                  {/* METADATA */}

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
                                        fontWeight:
                                          700,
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
                                        display:
                                          "flex",
                                        justifyContent:
                                          "space-between",
                                        gap: "10px",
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
                                        display:
                                          "flex",
                                        justifyContent:
                                          "space-between",
                                        gap: "10px",
                                        fontSize:
                                          "11px",
                                        color:
                                          "#64748b",
                                      }}
                                    >
                                      <span>
                                        Description
                                        length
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

                                  {/* KEYWORDS */}

                                  {output.keywords &&
                                    output.keywords
                                      .length > 0 && (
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
                                                {
                                                  keyword
                                                }
                                              </span>
                                            )
                                          )}
                                        </div>
                                      </div>
                                    )}
                                </div>
                              );
                            }

                            {/* OUTPUT ERROR */}

                            if (
                              part.state ===
                              "output-error"
                            ) {
                              return (
                                <div
                                  key={index}
                                  role="alert"
                                  style={{
                                    background:
                                      "#fef2f2",
                                    border:
                                      "1px solid #fecaca",
                                    borderRadius:
                                      "14px",
                                    padding:
                                      "14px",
                                    color:
                                      "#991b1b",
                                  }}
                                >
                                  <div
                                    style={{
                                      fontWeight:
                                        700,
                                      fontSize:
                                        "13px",
                                    }}
                                  >
                                    ⚠️ Analysis failed
                                  </div>

                                  <div
                                    style={{
                                      marginTop:
                                        "6px",
                                      fontSize:
                                        "11px",
                                      lineHeight:
                                        1.5,
                                    }}
                                  >
                                    The website
                                    analysis tool
                                    could not
                                    complete the
                                    request.
                                  </div>

                                  <button
                                    type="button"
                                    onClick={
                                      handleRetry
                                    }
                                    disabled={
                                      isBusy
                                    }
                                    style={{
                                      marginTop:
                                        "10px",
                                      border:
                                        "none",
                                      borderRadius:
                                        "9px",
                                      background:
                                        "#dc2626",
                                      color:
                                        "white",
                                      padding:
                                        "8px 12px",
                                      fontSize:
                                        "11px",
                                      fontWeight:
                                        700,
                                      cursor:
                                        isBusy
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                  >
                                    ↻ Retry analysis
                                  </button>
                                </div>
                              );
                            }
                          }

                          return null;
                        }
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}

            {/* =================================================
                SUBMITTED / THINKING
            ================================================= */}

            {status === "submitted" && (
              <div
                aria-live="polite"
                style={{
                  display: "flex",
                  justifyContent:
                    "flex-start",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    background: "white",
                    padding:
                      "12px 15px",
                    borderRadius:
                      "16px 16px 16px 4px",
                    color: "#64748b",
                    fontSize: "13px",
                    boxShadow:
                      "0 1px 4px rgba(0,0,0,0.08)",
                    display: "flex",
                    alignItems:
                      "center",
                    gap: "8px",
                  }}
                >
                  <span aria-hidden="true">
                    ✨
                  </span>

                  Thinking...
                </div>
              </div>
            )}

            {/* =================================================
                STREAMING
            ================================================= */}

            {status === "streaming" && (
              <div
                aria-live="polite"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  fontSize: "12px",
                  color: "#64748b",
                  marginBottom: "10px",
                  paddingLeft: "4px",
                }}
              >
                <span aria-hidden="true">
                  ✨
                </span>

                Generating response...
              </div>
            )}

            <div ref={messagesEndRef} />
          </main>

          {/* =================================================
              INPUT
          ================================================= */}

          <form
            onSubmit={handleSubmit}
            style={{
              padding: "10px",
              paddingBottom:
                "max(10px, env(safe-area-inset-bottom))",
              borderTop:
                "1px solid #e5e7eb",
              background: "white",
              display: "flex",
              gap: "7px",
              flexShrink: 0,
            }}
          >
            <input
              ref={inputRef}
              value={inputValue}
              onChange={(event) =>
                setInputValue(
                  event.target.value
                )
              }
              disabled={isBusy}
              placeholder="Analyze a website..."
              aria-label="Website analysis message"
              autoComplete="off"
              style={{
                flex: 1,
                minWidth: 0,
                border:
                  "1px solid #d1d5db",
                borderRadius: "12px",
                padding:
                  "11px 12px",
                outline: "none",
                fontSize: "14px",
                background: isBusy
                  ? "#f8fafc"
                  : "white",
              }}
            />

            {/* STOP */}

            {status === "streaming" ? (
              <button
                type="button"
                onClick={stop}
                aria-label="Stop AI response"
                style={{
                  border: "none",
                  borderRadius: "12px",
                  background: "#ef4444",
                  color: "white",
                  padding: "0 14px",
                  cursor: "pointer",
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                Stop
              </button>
            ) : (
              /* SEND */

              <button
                type="submit"
                disabled={
                  isBusy ||
                  !inputValue.trim()
                }
                aria-label="Send message"
                title={
                  !inputValue.trim()
                    ? "Enter a message"
                    : "Send message"
                }
                style={{
                  border: "none",
                  borderRadius: "12px",
                  background:
                    !isBusy &&
                    inputValue.trim()
                      ? "#2563eb"
                      : "#94a3b8",
                  color: "white",
                  padding: "0 16px",
                  cursor:
                    !isBusy &&
                    inputValue.trim()
                      ? "pointer"
                      : "not-allowed",
                  fontWeight: 600,
                  flexShrink: 0,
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