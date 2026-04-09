import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Globe,
  Save,
  Loader2,
  Key,
  Eye,
  EyeOff
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminSettings = () => {
  const { user, changePassword } = useAuth();
  const [settings, setSettings] = useState({
    company_name: "",
    phone: "",
    email: "",
    address: "",
    office_hours: "",
    footer_text: "",
    legal_disclaimer: "",
    linkedin_url: "",
    twitter_url: "",
    facebook_url: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Password change
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${API}/admin/settings`, { withCredentials: true });
      setSettings(response.data);
    } catch (error) {
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/admin/settings`, settings, { withCredentials: true });
      toast.success("Settings saved successfully");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      toast.error("New passwords don't match");
      return;
    }
    
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setChangingPassword(true);
    try {
      await changePassword(currentPassword, newPassword);
      toast.success("Password changed successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      const message = error.response?.data?.detail || "Failed to change password";
      toast.error(message);
    } finally {
      setChangingPassword(false);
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
      <div data-testid="admin-settings">
        <div className="mb-8">
          <h1 className="text-2xl font-heading font-semibold text-gray-900">Settings</h1>
          <p className="text-gray-500 mt-1">Manage business information and account settings</p>
        </div>

        <Tabs defaultValue="business" className="space-y-6">
          <TabsList className="bg-white border border-gray-200 p-1">
            <TabsTrigger value="business" className="data-[state=active]:bg-[#006341] data-[state=active]:text-white">
              Business Info
            </TabsTrigger>
            <TabsTrigger value="social" className="data-[state=active]:bg-[#006341] data-[state=active]:text-white">
              Social Links
            </TabsTrigger>
            <TabsTrigger value="account" className="data-[state=active]:bg-[#006341] data-[state=active]:text-white">
              Account
            </TabsTrigger>
          </TabsList>

          {/* Business Info */}
          <TabsContent value="business">
            <div className="bg-white border border-gray-200 p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Building className="h-4 w-4" /> Company Name
                  </Label>
                  <Input
                    value={settings.company_name}
                    onChange={(e) => handleChange("company_name", e.target.value)}
                    className="border-gray-200 rounded-none"
                    data-testid="settings-company-name"
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Phone className="h-4 w-4" /> Phone Number
                  </Label>
                  <Input
                    value={settings.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="border-gray-200 rounded-none"
                    data-testid="settings-phone"
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Mail className="h-4 w-4" /> Email Address
                  </Label>
                  <Input
                    type="email"
                    value={settings.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="border-gray-200 rounded-none"
                    data-testid="settings-email"
                  />
                </div>
                <div>
                  <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Clock className="h-4 w-4" /> Office Hours
                  </Label>
                  <Input
                    value={settings.office_hours}
                    onChange={(e) => handleChange("office_hours", e.target.value)}
                    className="border-gray-200 rounded-none"
                    data-testid="settings-hours"
                  />
                </div>
              </div>

              <div>
                <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="h-4 w-4" /> Office Address
                </Label>
                <Input
                  value={settings.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className="border-gray-200 rounded-none"
                  data-testid="settings-address"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Footer Description</Label>
                <Textarea
                  value={settings.footer_text}
                  onChange={(e) => handleChange("footer_text", e.target.value)}
                  rows={3}
                  className="border-gray-200 rounded-none"
                  data-testid="settings-footer-text"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Legal Disclaimer</Label>
                <Textarea
                  value={settings.legal_disclaimer}
                  onChange={(e) => handleChange("legal_disclaimer", e.target.value)}
                  rows={3}
                  className="border-gray-200 rounded-none"
                  data-testid="settings-disclaimer"
                />
              </div>

              <Button
                onClick={saveSettings}
                disabled={saving}
                className="bg-[#006341] hover:bg-[#004d33] text-white"
                data-testid="save-settings-btn"
              >
                {saving ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</>
                ) : (
                  <><Save className="mr-2 h-4 w-4" /> Save Settings</>
                )}
              </Button>
            </div>
          </TabsContent>

          {/* Social Links */}
          <TabsContent value="social">
            <div className="bg-white border border-gray-200 p-6 space-y-6">
              <div>
                <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Globe className="h-4 w-4" /> LinkedIn URL
                </Label>
                <Input
                  value={settings.linkedin_url}
                  onChange={(e) => handleChange("linkedin_url", e.target.value)}
                  placeholder="https://linkedin.com/company/..."
                  className="border-gray-200 rounded-none"
                  data-testid="settings-linkedin"
                />
              </div>
              <div>
                <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Globe className="h-4 w-4" /> Twitter/X URL
                </Label>
                <Input
                  value={settings.twitter_url}
                  onChange={(e) => handleChange("twitter_url", e.target.value)}
                  placeholder="https://twitter.com/..."
                  className="border-gray-200 rounded-none"
                  data-testid="settings-twitter"
                />
              </div>
              <div>
                <Label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Globe className="h-4 w-4" /> Facebook URL
                </Label>
                <Input
                  value={settings.facebook_url}
                  onChange={(e) => handleChange("facebook_url", e.target.value)}
                  placeholder="https://facebook.com/..."
                  className="border-gray-200 rounded-none"
                  data-testid="settings-facebook"
                />
              </div>

              <Button
                onClick={saveSettings}
                disabled={saving}
                className="bg-[#006341] hover:bg-[#004d33] text-white"
              >
                {saving ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</>
                ) : (
                  <><Save className="mr-2 h-4 w-4" /> Save Settings</>
                )}
              </Button>
            </div>
          </TabsContent>

          {/* Account Settings */}
          <TabsContent value="account">
            <div className="bg-white border border-gray-200 p-6">
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900">Account Information</h3>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Email:</span>
                    <span className="ml-2 font-medium">{user?.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Role:</span>
                    <span className="ml-2 font-medium capitalize">{user?.role}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                  <Key className="h-5 w-5" /> Change Password
                </h3>
                <form onSubmit={handlePasswordChange} className="mt-4 space-y-4 max-w-md">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Current Password</Label>
                    <div className="relative">
                      <Input
                        type={showCurrentPassword ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="border-gray-200 rounded-none pr-10"
                        data-testid="current-password-input"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">New Password</Label>
                    <div className="relative">
                      <Input
                        type={showNewPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="border-gray-200 rounded-none pr-10"
                        data-testid="new-password-input"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Confirm New Password</Label>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="border-gray-200 rounded-none"
                      data-testid="confirm-password-input"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={changingPassword}
                    className="bg-[#006341] hover:bg-[#004d33] text-white"
                    data-testid="change-password-btn"
                  >
                    {changingPassword ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Changing...</>
                    ) : (
                      "Change Password"
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
