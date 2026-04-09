import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const SiteContext = createContext(null);

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const SiteProvider = ({ children }) => {
  const [settings, setSettings] = useState(null);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [settingsRes, contentRes] = await Promise.all([
          axios.get(`${API}/settings/public`),
          axios.get(`${API}/content/public`)
        ]);
        setSettings(settingsRes.data);
        setContent(contentRes.data);
      } catch (error) {
        console.error("Failed to fetch site data:", error);
        // Use defaults
        setSettings({
          company_name: "Mydia Capital",
          phone: "(000) 000-0000",
          email: "info@mydiacapital.com",
          address: "Houston, Texas, USA",
          office_hours: "Monday – Friday, 9:00 AM – 5:00 PM CST",
          footer_text: "Institutional-grade financial advisory and capital solutions.",
          legal_disclaimer: "Mydia Capital is not a law firm and does not provide legal advice. Legal matters should be handled by licensed legal professionals."
        });
        setContent({
          hero_heading: "Structured Capital. Informed Decisions. Long-Term Clarity.",
          hero_subheading: "Comprehensive wealth management and strategic capital solutions for high net-worth individuals and growing enterprises.",
          hero_cta_text: "Request Consultation"
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const refreshData = async () => {
    try {
      const [settingsRes, contentRes] = await Promise.all([
        axios.get(`${API}/settings/public`),
        axios.get(`${API}/content/public`)
      ]);
      setSettings(settingsRes.data);
      setContent(contentRes.data);
    } catch (error) {
      console.error("Failed to refresh site data:", error);
    }
  };

  return (
    <SiteContext.Provider value={{ settings, content, loading, refreshData }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error("useSite must be used within SiteProvider");
  }
  return context;
};

export default SiteContext;
