"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.time) newErrors.time = "Please select a time";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const messageText = `Halo Kopi Kala, saya ingin melakukan reservasi meja dengan detail berikut:
• Nama: ${formData.name}
• No. Telepon: ${formData.phone}
• Tanggal: ${formData.date}
• Jam: ${formData.time}
${formData.message ? `• Catatan Khusus: ${formData.message}` : ""}`;

      const waUrl = `https://wa.me/628123456789?text=${encodeURIComponent(messageText)}`;
      window.open(waUrl, "_blank");

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          phone: "",
          date: "",
          time: "",
          message: "",
        });
      }, 5000);
    }
  };

  return (
    <div className="w-full bg-surface-container-low p-8 md:p-12 rounded-3xl border border-outline/25 shadow-xl relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="form-container"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-8 text-center lg:text-left">
              <h2 className="font-headline-lg text-[28px] md:text-[36px] font-extrabold text-on-surface mb-2">
                Reserve a Table
              </h2>
              <p className="font-body text-[16px] text-on-surface-variant/80">
                Ensure your spot in our cozy space.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-label-sm text-sm text-on-surface mb-2" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    className={`w-full bg-surface border ${
                      errors.name ? "border-error" : "border-outline/40"
                    } rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#FF8100] focus:border-[#FF8100] transition-all duration-300 outline-none font-body text-[16px] text-on-surface placeholder-on-surface-variant/40`}
                    id="name"
                    type="text"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <span className="text-error text-xs mt-1 block">{errors.name}</span>
                  )}
                </div>
                <div>
                  <label className="block font-label-sm text-sm text-on-surface mb-2" htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    className={`w-full bg-surface border ${
                      errors.phone ? "border-error" : "border-outline/40"
                    } rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#FF8100] focus:border-[#FF8100] transition-all duration-300 outline-none font-body text-[16px] text-on-surface placeholder-on-surface-variant/40`}
                    id="phone"
                    type="tel"
                    placeholder="+62 812..."
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && (
                    <span className="text-error text-xs mt-1 block">{errors.phone}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-label-sm text-sm text-on-surface mb-2" htmlFor="date">
                    Date
                  </label>
                  <input
                    className={`w-full bg-surface border ${
                      errors.date ? "border-error" : "border-outline/40"
                    } rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#FF8100] focus:border-[#FF8100] transition-all duration-300 outline-none font-body text-[16px] text-on-surface`}
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                  />
                  {errors.date && (
                    <span className="text-error text-xs mt-1 block">{errors.date}</span>
                  )}
                </div>
                <div>
                  <label className="block font-label-sm text-sm text-on-surface mb-2" htmlFor="time">
                    Time
                  </label>
                  <input
                    className={`w-full bg-surface border ${
                      errors.time ? "border-error" : "border-outline/40"
                    } rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#FF8100] focus:border-[#FF8100] transition-all duration-300 outline-none font-body text-[16px] text-on-surface`}
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                  />
                  {errors.time && (
                    <span className="text-error text-xs mt-1 block">{errors.time}</span>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-label-sm text-sm text-on-surface mb-2" htmlFor="message">
                  Special Requests (Optional)
                </label>
                <textarea
                  className="w-full bg-surface border border-outline/40 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[#FF8100] focus:border-[#FF8100] transition-all duration-300 outline-none font-body text-[16px] text-on-surface placeholder-on-surface-variant/40 resize-none"
                  id="message"
                  placeholder="Any dietary requirements or special occasions?"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-[#FF8100] text-white font-extrabold text-sm rounded-full hover:bg-[#A16207] transition-all duration-300 shadow-[0_8px_24px_rgba(255,129,0,0.35)] cursor-pointer"
              >
                Confirm Reservation
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-container"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <CheckCircle2 className="w-20 h-20 text-[#FF8100] mb-6" />
            </motion.div>
            <h3 className="font-headline-lg text-2xl font-bold text-on-surface mb-3">
              Reservation Confirmed!
            </h3>
            <p className="font-body text-on-surface-variant/80 max-w-sm mb-2">
              Thank you, <span className="font-bold text-on-surface">{formData.name}</span>. Your table is reserved for{" "}
              <span className="font-bold text-on-surface">{formData.date}</span> at{" "}
              <span className="font-bold text-on-surface">{formData.time}</span>.
            </p>
            <p className="text-sm text-text-muted">
              A SMS/WhatsApp confirmation has been sent to {formData.phone}.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
