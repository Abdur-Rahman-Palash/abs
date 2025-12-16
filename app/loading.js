export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 animate-pulse" />
        <p className="text-gray-600">Loading…</p>
      </div>
    </div>
  );
}
