"use client";

import { useState } from "react";

export default function Disclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-2xl rounded-xl border border-gray-200">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="project-details"
        onClick={() => setIsOpen((current) => !current)}
        className="flex w-full items-center justify-between rounded-xl p-5 text-left font-semibold text-gray-900 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
      >
        <span>About this project</span>

        <span
          aria-hidden="true"
          className="text-xl"
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {isOpen && (
        <div
          id="project-details"
          className="border-t border-gray-200 p-5 text-gray-600"
        >
          <p>
            This disclosure component demonstrates an accessible
            expandable section using the WAI-ARIA disclosure pattern.
          </p>

          <p className="mt-3">
            It can be opened and closed using the keyboard with
            Enter or Space.
          </p>
        </div>
      )}
    </div>
  );
}