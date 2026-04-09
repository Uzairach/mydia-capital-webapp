import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Save,
  Loader2,
  FileText,
  Home,
  Info,
  Briefcase,
  Globe,
  MessageSquare
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AdminContent = () => {
  const [content, setContent] = useState({
    hero_heading: "",
    hero_subheading: "",
    hero_cta_text: "",
    about_summary: "",
    loan_services_summary: "",
    foreign_investor_summary: "",
    contact_intro: "",
    footer_tagline: "",
    disclaimer_text: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await axios.get(`${API}/admin/content`, { withCredentials: true });
      setContent(response.data);
    } catch (error) {
      toast.error("Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setContent(prev => ({ ...prev, [field]: value }));
  };

  const saveContent = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/admin/content`, content, { withCredentials: true });
      toast.success("Content saved successfully");
    } catch (error) {
      toast.error("Failed to save content");
    } finally {
      setSaving(false);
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
      <div data-testid="admin-content">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-heading font-semibold text-gray-900">Site Content</h1>
            <p className="text-gray-500 mt-1">Edit website text and messaging</p>
          </div>
          <Button
            onClick={saveContent}
            disabled={saving}
            className="bg-[#006341] hover:bg-[#004d33] text-white"
            data-testid="save-content-btn"
          >
            {saving ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</>
            ) : (
              <><Save className="mr-2 h-4 w-4" /> Save All Changes</>
            )}
          </Button>
        </div>

        <div className="space-y-6">
          {/* Homepage Hero */}
          <div className="bg-white border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2 mb-4">
              <Home className="h-5 w-5 text-[#006341]" /> Homepage Hero
            </h2>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Hero Heading</Label>
                <Input
                  value={content.hero_heading}
                  onChange={(e) => handleChange("hero_heading", e.target.value)}
                  className="border-gray-200 rounded-none"
                  data-testid="content-hero-heading"
                />
                <p className="text-xs text-gray-500 mt-1">Main headline displayed on the homepage</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Hero Subheading</Label>
                <Textarea
                  value={content.hero_subheading}
                  onChange={(e) => handleChange("hero_subheading", e.target.value)}
                  rows={2}
                  className="border-gray-200 rounded-none"
                  data-testid="content-hero-subheading"
                />
                <p className="text-xs text-gray-500 mt-1">Supporting text below the main headline</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">CTA Button Text</Label>
                <Input
                  value={content.hero_cta_text}
                  onChange={(e) => handleChange("hero_cta_text", e.target.value)}
                  className="border-gray-200 rounded-none max-w-xs"
                  data-testid="content-hero-cta"
                />
              </div>
            </div>
          </div>

          {/* About Page */}
          <div className="bg-white border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2 mb-4">
              <Info className="h-5 w-5 text-[#006341]" /> About Page
            </h2>
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">About Summary</Label>
              <Textarea
                value={content.about_summary}
                onChange={(e) => handleChange("about_summary", e.target.value)}
                rows={4}
                className="border-gray-200 rounded-none"
                data-testid="content-about-summary"
              />
              <p className="text-xs text-gray-500 mt-1">Main description on the About page</p>
            </div>
          </div>

          {/* Loan Services */}
          <div className="bg-white border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2 mb-4">
              <Briefcase className="h-5 w-5 text-[#006341]" /> Loan Solutions
            </h2>
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Loan Services Summary</Label>
              <Textarea
                value={content.loan_services_summary}
                onChange={(e) => handleChange("loan_services_summary", e.target.value)}
                rows={3}
                className="border-gray-200 rounded-none"
                data-testid="content-loan-summary"
              />
              <p className="text-xs text-gray-500 mt-1">Introduction text for the Loan Solutions page</p>
            </div>
          </div>

          {/* Foreign Investor */}
          <div className="bg-white border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2 mb-4">
              <Globe className="h-5 w-5 text-[#006341]" /> Foreign Investor Advisory
            </h2>
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Foreign Investor Summary</Label>
              <Textarea
                value={content.foreign_investor_summary}
                onChange={(e) => handleChange("foreign_investor_summary", e.target.value)}
                rows={3}
                className="border-gray-200 rounded-none"
                data-testid="content-foreign-summary"
              />
              <p className="text-xs text-gray-500 mt-1">Introduction for the Foreign Investor Advisory page</p>
            </div>
          </div>

          {/* Contact Page */}
          <div className="bg-white border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2 mb-4">
              <MessageSquare className="h-5 w-5 text-[#006341]" /> Contact Page
            </h2>
            <div>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">Contact Introduction</Label>
              <Textarea
                value={content.contact_intro}
                onChange={(e) => handleChange("contact_intro", e.target.value)}
                rows={2}
                className="border-gray-200 rounded-none"
                data-testid="content-contact-intro"
              />
            </div>
          </div>

          {/* Footer & Legal */}
          <div className="bg-white border border-gray-200 p-6">
            <h2 className="text-lg font-medium text-gray-900 flex items-center gap-2 mb-4">
              <FileText className="h-5 w-5 text-[#006341]" /> Footer & Legal
            </h2>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Footer Tagline</Label>
                <Input
                  value={content.footer_tagline}
                  onChange={(e) => handleChange("footer_tagline", e.target.value)}
                  className="border-gray-200 rounded-none"
                  data-testid="content-footer-tagline"
                />
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Disclaimer Text</Label>
                <Textarea
                  value={content.disclaimer_text}
                  onChange={(e) => handleChange("disclaimer_text", e.target.value)}
                  rows={3}
                  className="border-gray-200 rounded-none"
                  data-testid="content-disclaimer"
                />
                <p className="text-xs text-gray-500 mt-1">Legal disclaimer shown in footer and relevant pages</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Save Button */}
        <div className="sticky bottom-6 mt-8 flex justify-end">
          <Button
            onClick={saveContent}
            disabled={saving}
            className="bg-[#006341] hover:bg-[#004d33] text-white shadow-lg"
            size="lg"
          >
            {saving ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</>
            ) : (
              <><Save className="mr-2 h-4 w-4" /> Save All Changes</>
            )}
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminContent;
