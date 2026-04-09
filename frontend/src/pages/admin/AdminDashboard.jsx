import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";
import { 
  Users, 
  UserPlus, 
  UserCheck, 
  UserX,
  ArrowRight,
  Clock,
  Mail,
  Loader2
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get(`${API}/admin/dashboard`, { withCredentials: true });
      setStats(response.data);
    } catch (error) {
      toast.error("Failed to load dashboard");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "new": return "bg-blue-100 text-blue-800";
      case "contacted": return "bg-yellow-100 text-yellow-800";
      case "closed": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-[#006341]" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div data-testid="admin-dashboard">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-heading font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of your leads and inquiries</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white border border-gray-200 p-6" data-testid="stat-total">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Inquiries</p>
                <p className="text-3xl font-semibold text-gray-900 mt-1">{stats?.total_leads || 0}</p>
              </div>
              <div className="h-12 w-12 bg-[#006341]/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-[#006341]" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 p-6" data-testid="stat-new">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">New</p>
                <p className="text-3xl font-semibold text-blue-600 mt-1">{stats?.new_leads || 0}</p>
              </div>
              <div className="h-12 w-12 bg-blue-100 flex items-center justify-center">
                <UserPlus className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 p-6" data-testid="stat-contacted">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Contacted</p>
                <p className="text-3xl font-semibold text-yellow-600 mt-1">{stats?.contacted_leads || 0}</p>
              </div>
              <div className="h-12 w-12 bg-yellow-100 flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 p-6" data-testid="stat-closed">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Closed</p>
                <p className="text-3xl font-semibold text-green-600 mt-1">{stats?.closed_leads || 0}</p>
              </div>
              <div className="h-12 w-12 bg-green-100 flex items-center justify-center">
                <UserX className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="font-heading text-lg font-medium text-gray-900">Recent Inquiries</h2>
            <Link
              to="/admin/leads"
              className="text-sm text-[#006341] hover:underline flex items-center"
            >
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          {stats?.recent_leads?.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {stats.recent_leads.map((lead) => (
                <div key={lead.id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <h3 className="font-medium text-gray-900 truncate">{lead.name}</h3>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${getStatusColor(lead.status)}`}>
                          {lead.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1 truncate">{lead.subject}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Mail className="h-3 w-3 mr-1" />
                          {lead.email}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatDate(lead.created_at)}
                        </span>
                      </div>
                    </div>
                    <Link
                      to={`/admin/leads?id=${lead.id}`}
                      className="text-[#006341] hover:underline text-sm ml-4"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No inquiries yet</p>
              <p className="text-sm text-gray-400 mt-1">
                Contact form submissions will appear here
              </p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
