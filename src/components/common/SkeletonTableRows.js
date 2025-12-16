'use client';

export default function SkeletonTableRows({ rows = 4 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="animate-pulse">
          <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-24" /></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-40" /></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-36" /></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-28" /></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-24" /></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-20" /></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-28" /></td>
          <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-32" /></td>
        </tr>
      ))}
    </>
  );
}
