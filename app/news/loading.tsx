export default function Loading() {
  return (
    <main className="bg-white px-4 py-24 text-[#1f2238]">
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="h-12 w-72 bg-gray-200" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-96 bg-gray-100" />
          ))}
        </div>
      </div>
    </main>
  );
}
