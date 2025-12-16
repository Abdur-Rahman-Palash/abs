export default function AdminLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow text-center">
        <div className="h-12 w-12 mx-auto mb-3 rounded-full bg-gray-200 animate-pulse" />
        <p className="text-gray-700">Loading admin dashboard…</p>
      </div>
    </div>
  );
}
