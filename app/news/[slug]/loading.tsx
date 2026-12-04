export default function Loading() {
  return (
    <main className="px-4 py-20 text-[#1f2238]">
      <div className="mx-auto max-w-5xl animate-pulse">
        <div className="h-4 w-28 bg-gray-200" />
        <div className="mt-12 h-16 max-w-3xl bg-gray-200" />
        <div className="mt-10 aspect-[16/9] bg-gray-100" />
      </div>
    </main>
  );
}
