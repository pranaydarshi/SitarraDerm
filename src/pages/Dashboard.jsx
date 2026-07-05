import React from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Clock, User, Sparkles, Sun, Moon, Pill, ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  upcomingAppointments,
  treatmentHistory,
  skincareRoutine,
} from "@/data/mockData";

export default function Dashboard() {
  const { user, openAuth, openBooking } = useApp();
  const navigate = useNavigate();

  if (!user) {
    return (
      <main
        data-testid="dashboard-locked"
        className="min-h-[80vh] flex items-center justify-center px-6"
      >
        <div className="max-w-md text-center">
          <p className="text-[10px] tracking-[0.32em] uppercase text-[#5C5F5C] mb-4">
            Members only
          </p>
          <h1 className="font-serif text-5xl md:text-6xl leading-[0.95] text-[#1F211F]">
            Your quiet space.
          </h1>
          <p className="mt-6 text-sm text-[#5C5F5C]">
            Sign in to view appointments, treatment history and your personalised routine.
          </p>
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              onClick={openAuth}
              data-testid="dashboard-login-cta"
              className="bg-[#1F211F] text-[#FAFAF5] hover:bg-[#3A3D3A] rounded-full px-7 py-3 text-sm"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate("/")}
              className="text-sm text-[#5C5F5C] hover:text-[#1F211F] transition"
            >
              ← Back home
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main data-testid="dashboard-page" className="pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-[10px] tracking-[0.32em] uppercase text-[#5C5F5C] mb-4">
              Your space
            </p>
            <h1 className="font-serif text-5xl md:text-6xl leading-[0.95] text-[#1F211F]">
              Welcome,{" "}<span className="italic text-[#5C5F5C]">{user.name.split(" ")[0]}.</span>
            </h1>
          </div>
          <button
            onClick={() => openBooking()}
            data-testid="dashboard-book-btn"
            className="inline-flex items-center gap-2 bg-[#1F211F] text-[#FAFAF5] hover:bg-[#3A3D3A] rounded-full pl-6 pr-2 py-2 text-sm transition self-start md:self-auto"
          >
            Book new appointment
            <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#FAFAF5] text-[#1F211F]">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Upcoming */}
          <section
            data-testid="dashboard-upcoming"
            className="lg:col-span-7 rounded-[28px] bg-[#F3EFE6] border border-[#E5E1D8] p-8 md:p-10"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-4 w-4 text-[#1F211F]" strokeWidth={1.5} />
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                  Upcoming
                </p>
              </div>
              <span className="text-xs text-[#5C5F5C]">{upcomingAppointments.length} scheduled</span>
            </div>

            <div className="space-y-3">
              {upcomingAppointments.map((a) => (
                <div
                  key={a.id}
                  data-testid={`dashboard-appointment-${a.id}`}
                  className="group flex items-center justify-between gap-4 bg-white/70 backdrop-blur rounded-2xl p-5 border border-white/60 hover:bg-white transition"
                >
                  <div className="flex items-center gap-5">
                    <div className="h-12 w-12 rounded-xl bg-[#1F211F] text-[#FAFAF5] flex flex-col items-center justify-center leading-none">
                      <span className="text-[9px] tracking-widest uppercase text-[#B8B4AA]">
                        {a.date.split(" ")[1]}
                      </span>
                      <span className="font-serif text-lg mt-0.5">{a.date.split(" ")[1]}</span>
                    </div>
                    <div>
                      <p className="font-serif text-xl text-[#1F211F]">{a.service}</p>
                      <p className="text-xs text-[#5C5F5C] mt-0.5">
                        {a.doctor} · {a.date} · {a.time}
                      </p>
                    </div>
                  </div>
                  <button className="text-xs text-[#5C5F5C] hover:text-[#1F211F] transition">
                    Reschedule
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Routine */}
          <section
            data-testid="dashboard-routine"
            className="lg:col-span-5 rounded-[28px] bg-white border border-[#E5E1D8] p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="h-4 w-4 text-[#1F211F]" strokeWidth={1.5} />
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                Routine · personalised
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sun className="h-4 w-4 text-[#D4C5B3]" strokeWidth={1.5} />
                  <p className="font-serif text-lg text-[#1F211F]">Morning</p>
                </div>
                <ol className="space-y-2.5">
                  {skincareRoutine.morning.map((r, i) => (
                    <li key={r.step} className="flex items-baseline gap-4 text-sm">
                      <span className="text-[10px] tracking-widest text-[#5C5F5C] w-4">
                        0{i + 1}
                      </span>
                      <span className="text-[#5C5F5C] w-24 shrink-0">{r.step}</span>
                      <span className="text-[#1F211F] flex-1">{r.product}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="h-px bg-[#E5E1D8]" />

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Moon className="h-4 w-4 text-[#1F211F]" strokeWidth={1.5} />
                  <p className="font-serif text-lg text-[#1F211F]">Evening</p>
                </div>
                <ol className="space-y-2.5">
                  {skincareRoutine.evening.map((r, i) => (
                    <li key={r.step} className="flex items-baseline gap-4 text-sm">
                      <span className="text-[10px] tracking-widest text-[#5C5F5C] w-4">
                        0{i + 1}
                      </span>
                      <span className="text-[#5C5F5C] w-24 shrink-0">{r.step}</span>
                      <span className="text-[#1F211F] flex-1">{r.product}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="h-px bg-[#E5E1D8]" />

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Pill className="h-4 w-4 text-[#1F211F]" strokeWidth={1.5} />
                  <p className="font-serif text-lg text-[#1F211F]">Prescriptions</p>
                </div>
                <ul className="space-y-2.5">
                  {skincareRoutine.prescriptions.map((p) => (
                    <li key={p.name} className="text-sm">
                      <p className="text-[#1F211F]">{p.name}</p>
                      <p className="text-xs text-[#5C5F5C] mt-0.5">{p.dose}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* History */}
          <section
            data-testid="dashboard-history"
            className="lg:col-span-12 rounded-[28px] bg-white border border-[#E5E1D8] p-8 md:p-10"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#1F211F]" strokeWidth={1.5} />
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                  Treatment history
                </p>
              </div>
              <button className="text-xs text-[#5C5F5C] hover:text-[#1F211F] transition">
                Export
              </button>
            </div>
            <div>
              {treatmentHistory.map((h, i) => (
                <div
                  key={h.id}
                  data-testid={`dashboard-history-${h.id}`}
                  className={`grid grid-cols-12 gap-4 py-5 items-center ${
                    i !== treatmentHistory.length - 1 ? "border-b border-[#E5E1D8]" : ""
                  }`}
                >
                  <div className="col-span-1 text-[10px] tracking-widest text-[#5C5F5C]">
                    0{i + 1}
                  </div>
                  <div className="col-span-11 md:col-span-6">
                    <p className="font-serif text-lg text-[#1F211F]">{h.name}</p>
                  </div>
                  <div className="hidden md:block md:col-span-3 text-sm text-[#5C5F5C]">
                    {h.date}
                  </div>
                  <div className="hidden md:block md:col-span-2 text-xs text-[#5C5F5C] text-right">
                    {h.note}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
