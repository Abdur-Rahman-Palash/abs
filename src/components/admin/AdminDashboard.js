'use client';

import { useEffect, useState } from 'react';
import LoadingSpinner from '@/src/components/common/LoadingSpinner';
import SkeletonTableRows from '@/src/components/common/SkeletonTableRows';

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filterDate, setFilterDate] = useState('');

  const fetchAppointments = async (date = '') => {
    setLoading(true);
    setError(null);
    try {
      const url = date ? `/api/appointments?date=${encodeURIComponent(date)}` : '/api/appointments';
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok && data.success !== false) {
        setAppointments(data.bookings || []);
      } else {
        setError(data.error || 'Failed to fetch appointments');
      }
    } catch (err) {
      console.error(err);
      setError('Network error fetching appointments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleFilterChange = (e) => {
    setFilterDate(e.target.value);
  };

  const applyFilter = () => {
    fetchAppointments(filterDate);
  };

  const clearFilter = () => {
    setFilterDate('');
    fetchAppointments();
  };

  const formatDate = (d) => {
    if (!d) return '';
    try {
      const dt = new Date(d);
      return dt.toLocaleDateString();
    } catch (e) {
      return d;
    }
  };

  const formatDateTime = (iso) => {
    if (!iso) return '';
    try {
      const dt = new Date(iso);
      return dt.toLocaleString();
    } catch (e) {
      return iso;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Admin Dashboard</h2>
        <div className="flex items-center space-x-3">
          <input
            type="date"
            value={filterDate}
            onChange={handleFilterChange}
            className="px-4 py-3 border rounded-md text-sm"
            aria-label="Filter by date"
          />
          <button
            onClick={applyFilter}
            className="px-4 py-3 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
          >
            Filter
          </button>
          <button
            onClick={clearFilter}
            className="px-4 py-3 bg-gray-100 text-gray-800 rounded-md text-sm hover:bg-gray-200"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="hidden sm:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading && (
              <tr>
                <td colSpan={8} className="px-6 py-6 text-center">
                  <div className="flex flex-col items-center">
                    <LoadingSpinner size={5} />
                    <p className="text-sm text-gray-500 mt-2">Loading appointments...</p>
                  </div>
                </td>
              </tr>
            )}

            {error && (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-center text-sm text-red-600">{error}</td>
              </tr>
            )}

            {!loading && !error && appointments.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-500">No appointments found.</td>
              </tr>
            )}

            {!loading && appointments.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-mono">{a.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{a.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.time}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.service}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDateTime(a.createdAt)}</td>
              </tr>
            ))}

            {loading && !appointments.length && <SkeletonTableRows rows={4} />}
          </tbody>
          </table>
        </div>

        {/* Mobile view: stacked cards */}
        <div className="block sm:hidden">
          {loading && (
            <div className="p-4">
              <LoadingSpinner size={4} />
            </div>
          )}

          {!loading && appointments.length === 0 && (
            <div className="p-4 text-center text-sm text-gray-500">No appointments found.</div>
          )}

          {!loading && appointments.map((a) => (
            <div key={a.id} className="p-4 border-b last:border-b-0">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-mono text-gray-700">{a.id}</div>
                <div className="text-xs text-gray-500">{formatDateTime(a.createdAt)}</div>
              </div>
              <div className="text-lg font-semibold text-gray-900">{a.name}</div>
              <div className="text-sm text-gray-700">{a.email} · {a.phone}</div>
              <div className="mt-2 text-sm text-gray-700">{a.service} • {a.date} @ {a.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
