"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronDown, Check, Loader2, X } from "lucide-react";

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const INDUSTRIES = [
  "Electrician",
  "Plumber",
  "HVAC / Heating Technician",
  "Solar Panel Installer",
  "EV Charging Installer",
  "Handyman",
  "Painter",
  "Carpenter",
  "Tiler",
  "Roofer",
  "Construction Contractor",
  "Hair Salon / Barber",
  "Beauty Salon / Spa",
  "Nail Salon",
  "Massage Therapist",
  "Fitness Trainer / Gym",
  "Other",
];

// Validation Regex
const REGEX = {
  phone: /^\+?[0-9\s\-()]{7,20}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  url: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
};

export default function LeadForm({ isOpen, onClose }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    businessName: "",
    industry: "",
    industryOther: "",
    serviceArea: "",
    hasWebsite: "No",
    websiteUrl: "",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState({
    phone: "",
    email: "",
    websiteUrl: "",
  });

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const validateField = (name: string, value: string) => {
    let error = "";
    if (name === "phone" && value) {
      if (value === "+") return true; // Allow initial + without error
      if (!REGEX.phone.test(value))
        error = "Please enter a valid international phone number";
    }
    if (name === "email" && value) {
      if (!REGEX.email.test(value))
        error = "Please enter a valid email address";
    }
    if (name === "websiteUrl" && value) {
      if (!REGEX.url.test(value)) error = "Please enter a valid website URL";
    }
    setFieldErrors((prev) => ({ ...prev, [name]: error }));
    return error === "";
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (["phone", "email", "websiteUrl"].includes(name)) {
      validateField(name, value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Final validation check
    const isPhoneValid = validateField("phone", formData.phone);
    const isEmailValid = validateField("email", formData.email);
    const isUrlValid =
      formData.hasWebsite === "Yes"
        ? validateField("websiteUrl", formData.websiteUrl)
        : true;

    if (!isPhoneValid || !isEmailValid || !isUrlValid) return;

    setIsSubmitting(true);
    setError(null);

    const tenantSlug = "growth-rocket";
    const siteSlug = "growth-rocket";

    try {
      const response = await fetch(
        `https://api.getgrowthrocket.com/api/v1/public/tenants/${tenantSlug}/sites/${siteSlug}/enquiries`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            businessName: formData.businessName,
            industry: formData.industry,
            industryOther:
              formData.industry === "Other"
                ? formData.industryOther
                : undefined,
            serviceArea: formData.serviceArea,
            hasWebsite: formData.hasWebsite === "Yes",
            websiteUrl:
              formData.hasWebsite === "Yes" ? formData.websiteUrl : undefined,
            message: formData.message,
            source: "PUBLIC_ENQUIRY",
            tags: ["Website", "Enquiry"],
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to submit enquiry. Please try again.");
      }

      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          name: "",
          phone: "",
          email: "",
          businessName: "",
          industry: "",
          industryOther: "",
          serviceArea: "",
          hasWebsite: "No",
          websiteUrl: "",
          message: "",
        });
        setFieldErrors({ phone: "", email: "", websiteUrl: "" });
        onClose();
      }, 3000);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="lead-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-[100] bg-[var(--color-haiti)]/40 backdrop-blur-sm"
            />

            {/* Modal Container */}
            <div
              key="lead-modal"
              className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
                className="relative w-full max-w-[640px] bg-white lg:rounded-3xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-screen lg:max-h-[95vh]"
              >
                {/* Header */}
                <div className="flex w-full justify-between items-center px-6 lg:px-10 pt-6 lg:pt-6 pb-4 bg-white sticky top-0 z-10">
                  <h2 className="font-poppins font-semibold text-[28px] text-[var(--color-haiti)]">
                    Let&apos;s connect
                  </h2>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors text-[var(--color-dolphin)] cursor-pointer"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Scrollable Form Content */}
                <div
                  className="overflow-y-auto px-6 lg:px-10 pb-24 lg:pb-6 custom-scrollbar"
                  data-lenis-prevent
                >
                  {isSuccess ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <Check className="w-10 h-10 text-green-500" />
                      </div>
                      <h3 className="text-2xl font-semibold text-slate-800 mb-2">
                        Message Sent!
                      </h3>
                      <p className="text-slate-600">
                        We&apos;ll get back to you shortly.
                      </p>
                    </div>
                  ) : (
                    <form className="space-y-2" onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                        {/* Full Name */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-slate-700 ml-1">
                            Full Name
                          </label>
                          <input
                            required
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full h-fit p-2 rounded-xl border border-slate-200 focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-slate-700"
                          />
                        </div>

                        {/* Phone Number */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-slate-700 ml-1">
                            Phone Number
                          </label>
                          <input
                            required
                            name="phone"
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`w-full h-fit p-2 rounded-xl border ${fieldErrors.phone ? "border-red-500" : "border-slate-200"} focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-slate-700 placeholder:text-slate-400`}
                          />
                          {fieldErrors.phone && (
                            <p className="text-red-500 text-[11px] font-medium ml-1">
                              {fieldErrors.phone}
                            </p>
                          )}
                        </div>

                        {/* Email Address */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-slate-700 ml-1">
                            Email Address
                          </label>
                          <input
                            required
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`w-full h-fit p-2 rounded-xl border ${fieldErrors.email ? "border-red-500" : "border-slate-200"} focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-slate-700`}
                          />
                          {fieldErrors.email && (
                            <p className="text-red-500 text-[11px] font-medium ml-1">
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>

                        {/* Business Name */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-slate-700 ml-1">
                            Business Name
                          </label>
                          <input
                            required
                            name="businessName"
                            type="text"
                            value={formData.businessName}
                            onChange={handleInputChange}
                            className="w-full h-fit p-2 rounded-xl border border-slate-200 focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-slate-700"
                          />
                        </div>

                        {/* Industry Dropdown (1/2 width) */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-slate-700 ml-1">
                            Type of Work / Industry
                          </label>
                          <div className="relative">
                            <select
                              required
                              name="industry"
                              value={formData.industry}
                              onChange={handleInputChange}
                              className="w-full h-[41.45px] py-1 pl-4 pr-10 rounded-xl border border-slate-200 focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-slate-700 bg-white appearance-none cursor-pointer"
                            >
                              <option value="" disabled>
                                Select Industry
                              </option>
                              {INDUSTRIES.map((ind) => (
                                <option key={ind} value={ind}>
                                  {ind}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                              size={18}
                            />
                          </div>
                        </div>

                        {/* Service Area (1/2 width) */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-medium text-slate-700 ml-1">
                            Service Area / Location
                          </label>
                          <input
                            required
                            name="serviceArea"
                            type="text"
                            value={formData.serviceArea}
                            onChange={handleInputChange}
                            className="w-full h-fit p-2 rounded-xl border border-slate-200 focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-slate-700"
                          />
                        </div>

                        {/* Conditional Other Industry */}
                        {formData.industry === "Other" && (
                          <div className="space-y-1.5 lg:col-span-2">
                            <label className="text-[13px] font-medium text-slate-700 ml-1">
                              Please specify
                            </label>
                            <input
                              required
                              name="industryOther"
                              type="text"
                              value={formData.industryOther}
                              onChange={handleInputChange}
                              className="w-full h-fit p-2 rounded-xl border border-slate-200 focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-slate-700"
                            />
                          </div>
                        )}

                        {/* Website Radio */}
                        <div className="space-y-2 lg:space-y-0 lg:col-span-2 lg:flex lg:gap-5 lg:my-1 lg:items-center pt-1">
                          <label className="text-[13px] font-medium text-slate-700 ml-1 mb-0">
                            Do you currently have a website?
                          </label>
                          <div className="flex gap-4 lg:mt-0 mt-2">
                            {["Yes", "No"].map((opt) => (
                              <label
                                key={opt}
                                className="flex items-center gap-1 cursor-pointer group"
                              >
                                <div className="relative flex items-center justify-center">
                                  <input
                                    type="radio"
                                    name="hasWebsite"
                                    value={opt}
                                    checked={formData.hasWebsite === opt}
                                    onChange={handleInputChange}
                                    className="sr-only"
                                  />
                                  <div
                                    className={`w-5 h-5 rounded-full border-2 transition-all ${
                                      formData.hasWebsite === opt
                                        ? "border-[var(--color-violet-42)] bg-[var(--color-violet-42)]"
                                        : "border-slate-300 group-hover:border-slate-400"
                                    }`}
                                  />
                                  {formData.hasWebsite === opt && (
                                    <div className="absolute w-2 h-2 rounded-full bg-white" />
                                  )}
                                </div>
                                <span className="text-slate-600 font-inter text-sm">
                                  {opt}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* Conditional Website URL */}
                        {formData.hasWebsite === "Yes" && (
                          <div className="space-y-1.5 lg:col-span-2">
                            <label className="text-[13px] font-medium text-slate-700 ml-1">
                              Website URL
                            </label>
                            <input
                              required
                              name="websiteUrl"
                              type="text"
                              value={formData.websiteUrl}
                              onChange={handleInputChange}
                              className={`w-full h-fit p-2 rounded-xl border ${fieldErrors.websiteUrl ? "border-red-500" : "border-slate-200"} focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-slate-700`}
                            />
                            {fieldErrors.websiteUrl && (
                              <p className="text-red-500 text-[11px] font-medium ml-1">
                                {fieldErrors.websiteUrl}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Message */}
                        <div className="space-y-1.5 lg:col-span-2">
                          <label className="text-[13px] font-medium text-slate-700 ml-1">
                            Message (Optional)
                          </label>
                          <textarea
                            name="message"
                            rows={3}
                            value={formData.message}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[var(--color-violet-42)] focus:ring-2 focus:ring-[var(--color-violet-42)]/20 outline-none transition-all font-inter text-sm text-slate-700 resize-none"
                          />
                        </div>
                      </div>

                      {error && (
                        <p className="text-red-500 text-[13px] font-medium">
                          {error}
                        </p>
                      )}

                      <button
                        disabled={isSubmitting}
                        type="submit"
                        className="btn-primary w-full mt-4 shadow-lg shadow-[var(--color-violet-42)]/20 disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer h-[52px]"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="animate-spin h-5 w-5 text-white" />
                            Submitting...
                          </>
                        ) : (
                          "Submit Enquiry"
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f8fafc;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </>
  );
}
