"use client";

import { KeyboardEvent, useRef, useState } from "react";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    content:
      "This project demonstrates accessible React components built from scratch.",
  },
  {
    id: "projects",
    label: "Projects",
    content:
      "The playground contains a modal dialog, tabs, and disclosure component.",
  },
  {
    id: "skills",
    label: "Skills",
    content:
      "React, TypeScript, accessibility, ARIA patterns, and keyboard interaction.",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    const nextTab = tabs[nextIndex];

    setActiveTab(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const activeTabData = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="w-full max-w-2xl">
      <div
        role="tablist"
        aria-label="Project information"
        className="flex border-b border-gray-300"
      >
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`px-5 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset ${
                isActive
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
        className="rounded-b-lg border border-t-0 border-gray-200 p-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <h3 className="mb-2 text-lg font-semibold">
          {activeTabData?.label}
        </h3>

        <p className="text-gray-600">
          {activeTabData?.content}
        </p>
      </div>
    </div>
  );
}