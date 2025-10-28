import { Users } from 'lucide-react';

export default function ClientsPage() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
      <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        Clients Management
      </h3>
      <p className="text-gray-600">Client management features coming soon...</p>
    </div>
  );
}