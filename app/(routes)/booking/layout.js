export default function BookingLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {children}
      </div>
    </div>
  );
}
