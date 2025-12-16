import AdminDashboard from '@/src/components/admin/AdminDashboard';

export const metadata = {
  title: 'Admin - Appointments',
};

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4">
        <AdminDashboard />
      </div>
    </div>
  );
}
