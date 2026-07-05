import React, { useState, useEffect, useMemo } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Check, ArrowRight, ArrowLeft, User, Sparkles, CalendarDays, Send, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { useApp } from "@/context/AppContext";
import { services, doctors, timeSlots, consultationCategories } from "@/data/mockData";
import { paymentsApi, startRazorpayCheckout } from "@/lib/payments";

const steps = [
  { key: "service", label: "Treatment", icon: Sparkles },
  { key: "doctor", label: "Practitioner", icon: User },
  { key: "when", label: "Date & Time", icon: CalendarDays },
  { key: "contact", label: "Confirm", icon: Send },
];

export default function BookingModal() {
  const { bookingOpen, closeBooking, bookingSeed, user } = useApp();

  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(null);
  const [doctorId, setDoctorId] = useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [confirmed, setConfirmed] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState(null); // {payment_id, demo_mode}
  const [pconfig, setPconfig] = useState(null); // {deposit_amount, currency, demo_mode, key_id}

  useEffect(() => {
    if (!bookingOpen || pconfig) return;
    paymentsApi.config().then(setPconfig).catch(() => {
      setPconfig({ deposit_amount: 50000, currency: "INR", demo_mode: true, key_id: "" });
    });
  }, [bookingOpen, pconfig]);

  const depositRupees = pconfig ? Math.round(pconfig.deposit_amount / 100) : 500;

  const service = useMemo(() => services.find((s) => s.id === serviceId), [serviceId]);
  const doctor = useMemo(() => doctors.find((d) => d.id === doctorId), [doctorId]);

  useEffect(() => {
    if (bookingOpen) {
      if (bookingSeed?.serviceId) setServiceId(bookingSeed.serviceId);
      if (user) setForm((f) => ({ ...f, name: user.name, email: user.email }));
    }
  }, [bookingOpen, bookingSeed, user]);

  const reset = () => {
    setStep(0);
    setServiceId(null);
    setDoctorId(null);
    setDate(null);
    setTime(null);
    setForm({ name: "", email: "", phone: "", notes: "" });
    setConfirmed(false);
    setPaying(false);
    setPaymentInfo(null);
  };

  const handleClose = (open) => {
    if (!open) {
      closeBooking();
      setTimeout(reset, 400);
    }
  };

  const canNext =
    (step === 0 && serviceId) ||
    (step === 1 && doctorId) ||
    (step === 2 && date && time) ||
    step === 3;

  const submit = () => {
    if (!form.name || !form.email.includes("@") || !form.phone) {
      toast.error("Please complete name, email and phone");
      return;
    }
    setConfirmed(true);
    toast.success("Appointment reserved — see you soon");
  };

  return (
    <Dialog open={bookingOpen} onOpenChange={handleClose}>
      <DialogContent
        data-testid="booking-modal"
        className="max-w-4xl p-0 border-0 bg-[#FAFAF5] rounded-[32px] overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
      >
        {confirmed ? (
          <div className="p-10 md:p-14 text-center" data-testid="booking-confirmed">
            <div className="mx-auto h-16 w-16 rounded-full bg-[#1F211F] text-[#FAFAF5] flex items-center justify-center mb-8">
              <Check className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C] mb-2">
                  Confirmed
                </p>
            <h3 className="font-serif text-4xl md:text-5xl leading-tight text-[#1F211F] mb-4">
                We'll see you soon, {form.name.split(" ")[0]}.
              </h3>
            <p className="text-sm text-[#5C5F5C] max-w-md mx-auto">
                Please arrive 5 minutes early at Siri Laxmi Arcade, Chikkadpally.
              </p>
            <div className="mt-10 inline-block text-left bg-[#F3EFE6] rounded-2xl px-6 py-5 border border-[#E5E1D8]">
              <p className="text-xs text-[#5C5F5C]">{service?.name} · with {doctor?.name}</p>
              <p className="font-serif text-2xl text-[#1F211F] mt-1">
                {date ? format(date, "EEE, d MMM yyyy") : ""} · {time}
              </p>
            </div>
            <div className="mt-10">
              <button
                onClick={() => handleClose(false)}
                data-testid="booking-close-btn"
                className="text-sm text-[#1F211F] underline underline-offset-8 decoration-[#D4C5B3]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Step rail */}
            <div className="px-6 md:px-10 pt-8 pb-6 border-b border-[#E5E1D8]">
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C] mb-4">Book · Step {step + 1} of 4</p>
                <p className="hidden md:block text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                  Sitarra Dermatology
                </p>
              </div>
              <div className="mt-5 grid grid-cols-4 gap-3">
                {steps.map((s, i) => {
                  const Icon = s.icon;
                  const active = i === step;
                  const done = i < step;
                  return (
                    <div
                      key={s.key}
                      data-testid={`booking-step-indicator-${i}`}
                      className="flex flex-col gap-2"
                    >
                      <div
                        className={`h-1 rounded-full transition-all duration-500 ${
                          active || done ? "bg-[#1F211F]" : "bg-[#E5E1D8]"
                        }`}
                      />
                      <div className="flex items-center gap-2 text-xs">
                        <Icon
                          className={`h-3.5 w-3.5 ${active || done ? "text-[#1F211F]" : "text-[#5C5F5C]"}`}
                          strokeWidth={1.5}
                        />
                        <span className={active || done ? "text-[#1F211F]" : "text-[#5C5F5C]"}>
                          {s.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-6 md:p-10">
              {step === 0 && (
                <div data-testid="booking-step-service">
                  <h3 className="font-serif text-3xl md:text-4xl text-[#1F211F] mb-8">
                    What brings you in?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {services.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setServiceId(s.id)}
                        data-testid={`booking-service-${s.id}`}
                        className={`text-left rounded-2xl border p-5 transition-all duration-300 ${
                          serviceId === s.id
                            ? "border-[#1F211F] bg-[#1F211F] text-[#FAFAF5]"
                            : "border-[#E5E1D8] hover:border-[#1F211F]/50 bg-white"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-1">
                            <p className={`font-serif text-lg ${serviceId === s.id ? "text-[#FAFAF5]" : "text-[#1F211F]"}`}>
                              {s.name}
                            </p>
                            <p className={`text-xs mt-1 ${serviceId === s.id ? "text-[#B8B4AA]" : "text-[#5C5F5C]"}`}>
                              {s.duration}
                            </p>
                            <ul className="mt-2 space-y-1">
                              {s.subItems?.map((item) => (
                                <li key={item} className={`text-[11px] ${serviceId === s.id ? "text-[#B8B4AA]" : "text-[#5C5F5C]"}`}>· {item}</li>
                              ))}
                            </ul>
                          </div>
                          {serviceId === s.id && <Check className="h-5 w-5 shrink-0 mt-1" strokeWidth={1.5} />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div data-testid="booking-step-doctor">
                  <h3 className="font-serif text-3xl md:text-4xl text-[#1F211F] mb-8">
                    Choose a practitioner.
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {doctors.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setDoctorId(d.id)}
                        data-testid={`booking-doctor-${d.id}`}
                        className={`text-left rounded-2xl border p-5 transition-all duration-300 flex items-center gap-4 ${
                          doctorId === d.id
                            ? "border-[#1F211F] bg-[#1F211F] text-[#FAFAF5]"
                            : "border-[#E5E1D8] hover:border-[#1F211F]/50 bg-white"
                        }`}
                      >
                        <div className="h-14 w-14 rounded-full overflow-hidden bg-[#F3EFE6] shrink-0 ring-1 ring-[#E5E1D8]">
                          <img src={d.avatar} alt={d.name} className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className={`font-serif text-xl ${doctorId === d.id ? "text-[#FAFAF5]" : "text-[#1F211F]"}`}>
                            {d.name}
                          </p>
                          <p className={`text-xs mt-0.5 ${doctorId === d.id ? "text-[#B8B4AA]" : "text-[#5C5F5C]"}`}>
                            {d.role} · {d.yrs}y
                          </p>
                          <p className={`text-xs mt-1 ${doctorId === d.id ? "text-[#B8B4AA]" : "text-[#5C5F5C]"}`}>
                            {d.focus}
                          </p>
                        </div>
                        {doctorId === d.id && <Check className="h-5 w-5" strokeWidth={1.5} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div data-testid="booking-step-when">
                  <h3 className="font-serif text-3xl md:text-4xl text-[#1F211F] mb-8">
                    When suits you?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white border border-[#E5E1D8] rounded-2xl p-4 flex items-center justify-center">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={{ before: new Date() }}
                        data-testid="booking-calendar"
                        classNames={{
                          day_selected:
                            "bg-[#1F211F] text-[#FAFAF5] hover:bg-[#1F211F] focus:bg-[#1F211F] hover:text-[#FAFAF5]",
                          day_today: "bg-[#F3EFE6] text-[#1F211F]",
                          caption_label: "font-serif text-lg",
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C] mb-4">
                        Available times · Morning (11 AM–2 PM) &amp; Evening (7–8:30 PM)
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((t) => (
                          <button
                            key={t}
                            onClick={() => setTime(t)}
                            disabled={!date}
                            data-testid={`booking-time-${t}`}
                            className={`rounded-full py-2.5 text-sm transition-all ${
                              time === t
                                ? "bg-[#1F211F] text-[#FAFAF5]"
                                : "bg-white border border-[#E5E1D8] text-[#1F211F] hover:border-[#1F211F]/50"
                            } disabled:opacity-40 disabled:cursor-not-allowed`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      {!date && (
                        <p className="mt-4 text-xs text-[#5C5F5C]">
                          Choose a date to view available slots.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div data-testid="booking-step-contact">
                  <h3 className="font-serif text-3xl md:text-4xl text-[#1F211F] mb-8">
                    Final touches.
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    <div className="md:col-span-3 space-y-4">
                      <div>
                        <label className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                          Full name
                        </label>
                        <input
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          data-testid="booking-input-name"
                          className="mt-2 w-full bg-white border border-[#E5E1D8] rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#1F211F] transition"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                            Email
                          </label>
                          <input
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            data-testid="booking-input-email"
                            className="mt-2 w-full bg-white border border-[#E5E1D8] rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#1F211F] transition"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                            Phone
                          </label>
                          <input
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            data-testid="booking-input-phone"
                            className="mt-2 w-full bg-white border border-[#E5E1D8] rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#1F211F] transition"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                          Anything we should know?
                        </label>
                        <textarea
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          rows={3}
                          data-testid="booking-input-notes"
                          className="mt-2 w-full bg-white border border-[#E5E1D8] rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#1F211F] transition resize-none"
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <div className="rounded-2xl bg-[#F3EFE6] border border-[#E5E1D8] p-6">
                        <p className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C] mb-4">
                          Reservation
                        </p>
                        <p className="font-serif text-2xl text-[#1F211F] leading-snug">
                          {service?.name}
                        </p>
                        <div className="mt-5 space-y-3 text-sm text-[#3A3D3A]">
                          <div className="flex justify-between">
                            <span className="text-[#5C5F5C]">Practitioner</span>
                            <span>{doctor?.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#5C5F5C]">Date</span>
                            <span>{date ? format(date, "d MMM yyyy") : "—"}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#5C5F5C]">Time</span>
                            <span>{time || "—"}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#5C5F5C]">Duration</span>
                            <span>{service?.duration}</span>
                          </div>
                        </div>
                        <div className="mt-5 pt-5 border-t border-[#E5E1D8] flex items-center justify-between">
                          <span className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                            Consultation deposit
                          </span>
                          <span className="font-serif text-2xl text-[#1F211F]">
                            ₹{depositRupees}
                          </span>
                        </div>
                        <p className="mt-3 flex items-center gap-2 text-[11px] text-[#5C5F5C]">
                           <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                           Consultation Fee · ₹500 · Mon–Sat
                          {pconfig?.demo_mode && (
                            <span className="ml-1 rounded-full bg-[#D4C5B3]/50 px-2 py-0.5 text-[10px] tracking-widest uppercase text-[#1F211F]">
                              Demo
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer nav */}
            <div className="px-6 md:px-10 py-5 border-t border-[#E5E1D8] flex items-center justify-between bg-[#FAFAF5]">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                data-testid="booking-back-btn"
                className="inline-flex items-center gap-2 text-sm text-[#1F211F] disabled:opacity-30 hover:text-[#5C5F5C] transition"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                Back
              </button>

              {step < 3 ? (
                <button
                  onClick={() => canNext && setStep((s) => s + 1)}
                  disabled={!canNext}
                  data-testid="booking-next-btn"
                  className="inline-flex items-center gap-2 bg-[#1F211F] text-[#FAFAF5] hover:bg-[#3A3D3A] rounded-full pl-6 pr-2 py-2 text-sm transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Continue
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#FAFAF5] text-[#1F211F]">
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </button>
              ) : (
                <button
                  onClick={submit}
                  disabled={paying}
                  data-testid="booking-confirm-btn"
                  className="inline-flex items-center gap-2 bg-[#1F211F] text-[#FAFAF5] hover:bg-[#3A3D3A] rounded-full pl-6 pr-2 py-2 text-sm transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {paying ? (
                    <>
                      Processing…
                      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#FAFAF5] text-[#1F211F]">
                        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
                      </span>
                    </>
                  ) : (
                    <>
                      Pay ₹{depositRupees} & Confirm
                      <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#FAFAF5] text-[#1F211F]">
                        <Check className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                    </>
                  )}
                </button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
