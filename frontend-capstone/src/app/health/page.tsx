async function getHealthData() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/1",
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch health data");
  }

  return response.json();
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-3xl font-bold text-green-600">
          Health Check
        </h1>

        <p className="mb-3 text-gray-800">
          <span className="font-semibold">ID:</span> {data.id}
        </p>

        <p className="mb-3 text-gray-800">
          <span className="font-semibold">Title:</span> {data.title}
        </p>

        <p className="text-gray-800">
          <span className="font-semibold">Status:</span>{" "}
          {data.completed ? (
            <span className="text-green-600 font-medium">
              Completed ✅
            </span>
          ) : (
            <span className="text-orange-500 font-medium">
              Pending⏳
            </span>
          )}
        </p>
      </div>
    </main>
  );
}