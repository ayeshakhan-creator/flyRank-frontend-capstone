import Modal from "./Modal";
import Tabs from "./Tabs";
import Disclosure from "./Disclosure";

export default function PlaygroundPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900">
          Accessible Component Playground
        </h1>

        <p className="mt-2 text-gray-600">
          FE-05 — Accessible component fundamentals
        </p>

        <div className="mt-10 space-y-10">
          <section>
            <h2 className="mb-4 text-xl font-semibold">
              Modal Dialog
            </h2>
            <Modal />
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              Tabs
            </h2>
            <Tabs />
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold">
              Disclosure
            </h2>
            <Disclosure />
          </section>
        </div>
      </div>
    </main>
  );
}