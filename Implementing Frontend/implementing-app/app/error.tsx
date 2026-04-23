"use client";

export default function Error() {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-4">An error occurred</h1>
      <p className="text-gray-600">Sorry, something went wrong.</p>
    </div>
  );
}
