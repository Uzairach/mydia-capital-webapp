import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import SEO, { SEO_CONFIG } from "@/components/SEO";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle2,
  Loader2
} from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    service_interest: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const serviceOptions = [
    { value: "business-loans", label: "Business Loans" },
    { value: "commercial-loans", label: "Commercial Loans" },
    { value: "personal-loans", label: "Personal Loans" },
    { value: "real-estate", label: "Real Estate Loans" },
    { value: "auto-financing", label: "Auto Financing" },
    { value: "investment-tools", label: "Investment Planning Tools" },
    { value: "foreign-investor", label: "Foreign Investor Advisory" },
    { value: "general", label: "General Inquiry" }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({ ...prev, service_interest: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/contact`, formData);
      setIsSubmitted(true);
      toast.success("Your message has been sent successfully");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        service_interest: ""
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Office Location",
      content: "Houston, Texas, USA"
    },
    {
      icon: Phone,
      title: "Phone",
      content: "(000) 000-0000"
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@mydiacapital.com"
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Monday – Friday, 9:00 AM – 5:00 PM CST"
    }
  ];

  return (
    <div data-testid="contact-page">
      <SEO {...SEO_CONFIG.contact} />
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-gray-200" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.2em] text-[#006341] font-semibold mb-4">
              Contact Us
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-medium text-gray-900 tracking-tight mb-6">
              Begin the Conversation
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're prepared to discuss your financial objectives and explore how 
              our advisory services can support your goals. Reach out to schedule 
              a consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-[#F3F4F6]" data-testid="contact-form-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="font-heading text-2xl font-medium text-gray-900 mb-8">
                Contact Information
              </h2>
              <div className="space-y-8">
                {contactInfo.map((info, idx) => (
                  <div key={idx} className="flex items-start" data-testid={`contact-info-${idx}`}>
                    <info.icon className="h-5 w-5 text-[#006341] mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-medium text-gray-900 mb-1">{info.title}</h3>
                      <p className="text-gray-600">{info.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* What to Expect */}
              <div className="mt-12 p-6 bg-white border border-gray-200">
                <h3 className="font-heading text-lg font-medium text-gray-900 mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-[#006341] mr-2 mt-0.5 flex-shrink-0" />
                    Response within 1-2 business days
                  </li>
                  <li className="flex items-start text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-[#006341] mr-2 mt-0.5 flex-shrink-0" />
                    Initial assessment of your needs
                  </li>
                  <li className="flex items-start text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-[#006341] mr-2 mt-0.5 flex-shrink-0" />
                    No-obligation consultation
                  </li>
                  <li className="flex items-start text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-[#006341] mr-2 mt-0.5 flex-shrink-0" />
                    Confidential discussion
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-200 p-8 lg:p-12">
                {isSubmitted ? (
                  <div className="text-center py-12" data-testid="form-success">
                    <CheckCircle2 className="h-16 w-16 text-[#006341] mx-auto mb-6" />
                    <h2 className="font-heading text-2xl font-medium text-gray-900 mb-4">
                      Message Received
                    </h2>
                    <p className="text-gray-600 mb-8">
                      Thank you for reaching out. A member of our team will review 
                      your inquiry and respond within 1-2 business days.
                    </p>
                    <Button 
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                      className="border-[#006341] text-[#006341] hover:bg-[#006341] hover:text-white px-8 py-3 rounded-sm"
                      data-testid="send-another-btn"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-heading text-2xl font-medium text-gray-900 mb-2">
                      Request a Consultation
                    </h2>
                    <p className="text-gray-600 mb-8">
                      Complete the form below and we'll be in touch to discuss your needs.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div>
                          <Label htmlFor="name" className="text-sm font-medium text-gray-700 mb-2 block">
                            Full Name <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Your full name"
                            className="w-full px-4 py-3 border border-gray-200 rounded-none focus:ring-2 focus:ring-[#006341] focus:border-[#006341]"
                            required
                            data-testid="contact-name-input"
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 block">
                            Email Address <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="your@email.com"
                            className="w-full px-4 py-3 border border-gray-200 rounded-none focus:ring-2 focus:ring-[#006341] focus:border-[#006341]"
                            required
                            data-testid="contact-email-input"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Phone */}
                        <div>
                          <Label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-2 block">
                            Phone Number
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="(000) 000-0000"
                            className="w-full px-4 py-3 border border-gray-200 rounded-none focus:ring-2 focus:ring-[#006341] focus:border-[#006341]"
                            data-testid="contact-phone-input"
                          />
                        </div>

                        {/* Service Interest */}
                        <div>
                          <Label htmlFor="service" className="text-sm font-medium text-gray-700 mb-2 block">
                            Area of Interest
                          </Label>
                          <Select onValueChange={handleSelectChange} value={formData.service_interest}>
                            <SelectTrigger 
                              className="w-full px-4 py-3 border border-gray-200 rounded-none focus:ring-2 focus:ring-[#006341]"
                              data-testid="contact-service-select"
                            >
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent>
                              {serviceOptions.map(option => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Subject */}
                      <div>
                        <Label htmlFor="subject" className="text-sm font-medium text-gray-700 mb-2 block">
                          Subject <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder="How can we help you?"
                          className="w-full px-4 py-3 border border-gray-200 rounded-none focus:ring-2 focus:ring-[#006341] focus:border-[#006341]"
                          required
                          data-testid="contact-subject-input"
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <Label htmlFor="message" className="text-sm font-medium text-gray-700 mb-2 block">
                          Message <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Please describe your inquiry or financial objectives..."
                          rows={6}
                          className="w-full px-4 py-3 border border-gray-200 rounded-none focus:ring-2 focus:ring-[#006341] focus:border-[#006341] resize-none"
                          required
                          data-testid="contact-message-input"
                        />
                      </div>

                      {/* Submit Button */}
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#006341] hover:bg-[#004d33] text-white py-4 rounded-sm font-medium"
                        data-testid="contact-submit-btn"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-white border-y border-gray-200" data-testid="contact-disclaimer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              <strong>Mydia Capital is not a law firm and does not provide legal advice.</strong> 
              {" "}Legal matters should be handled by licensed legal professionals.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
