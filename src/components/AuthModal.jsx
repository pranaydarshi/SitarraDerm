import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Mail, KeyRound } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";

export default function AuthModal() {
  const { authOpen, closeAuth, login } = useApp();
  const [mode, setMode] = useState("login"); // login | signup
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");

  const reset = () => {
    setMode("login");
    setStep(1);
    setEmail("");
    setName("");
    setOtp("");
  };

  const handleClose = (open) => {
    if (!open) {
      closeAuth();
      setTimeout(reset, 400);
    }
  };

  const sendOtp = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    if (mode === "signup" && name.trim().length < 2) {
      toast.error("Please share your name");
      return;
    }
    toast.success("Code sent — check your inbox (demo: use 000000)");
    setStep(2);
  };

  const verify = (e) => {
    e.preventDefault();
    if (otp !== "000000" && otp.length !== 6) {
      toast.error("Enter the 6-digit code (demo: 000000)");
      return;
    }
    const displayName = name.trim() || email.split("@")[0].replace(/\W/g, " ");
    login({
      name: displayName.replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
    });
    toast.success("Welcome to Lumière");
    setTimeout(reset, 400);
  };

  return (
    <Dialog open={authOpen} onOpenChange={handleClose}>
      <DialogContent
        data-testid="auth-modal"
        className="max-w-md p-0 border-0 bg-[#FAFAF5] rounded-[28px] overflow-hidden shadow-2xl"
      >
        <div className="p-8 md:p-10">
          <div className="mb-8">
            <p className="text-[10px] tracking-[0.32em] uppercase text-[#5C5F5C] mb-3">
              {mode === "login" ? "Welcome back" : "New here"}
            </p>
            <h2 className="font-serif text-4xl leading-tight text-[#1F211F]">
              {step === 1
                ? mode === "login"
                  ? "Sign in to Lumière."
                  : "Create your space."
                : "Enter your code."}
            </h2>
            <p className="mt-3 text-sm text-[#5C5F5C]">
              {step === 1
                ? "We use a one-time code — no passwords to remember."
                : `We sent a 6-digit code to ${email}`}
            </p>
          </div>

          {step === 1 ? (
            <form onSubmit={sendOtp} className="space-y-4" data-testid="auth-step-1">
              {mode === "signup" && (
                <div>
                  <label className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                    Full name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aurélie Blanc"
                    data-testid="auth-name-input"
                    className="mt-2 w-full bg-white border border-[#E5E1D8] rounded-2xl px-4 py-3 text-sm outline-none focus:border-[#1F211F] transition"
                  />
                </div>
              )}
              <div>
                <label className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                  Email
                </label>
                <div className="mt-2 flex items-center bg-white border border-[#E5E1D8] rounded-2xl px-4 focus-within:border-[#1F211F] transition">
                  <Mail className="h-4 w-4 text-[#5C5F5C] mr-3" strokeWidth={1.5} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    data-testid="auth-email-input"
                    className="flex-1 bg-transparent py-3 text-sm outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                data-testid="auth-continue-btn"
                className="w-full bg-[#1F211F] text-[#FAFAF5] hover:bg-[#3A3D3A] rounded-full py-3.5 text-sm transition-all duration-300"
              >
                Continue
              </button>
            </form>
          ) : (
            <form onSubmit={verify} className="space-y-4" data-testid="auth-step-2">
              <div>
                <label className="text-[10px] tracking-[0.28em] uppercase text-[#5C5F5C]">
                  Verification code
                </label>
                <div className="mt-2 flex items-center bg-white border border-[#E5E1D8] rounded-2xl px-4 focus-within:border-[#1F211F] transition">
                  <KeyRound className="h-4 w-4 text-[#5C5F5C] mr-3" strokeWidth={1.5} />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    placeholder="000000"
                    data-testid="auth-otp-input"
                    className="flex-1 bg-transparent py-3 text-sm outline-none tracking-[0.4em]"
                  />
                </div>
                <p className="mt-2 text-xs text-[#5C5F5C]">
                  Demo tip: use <span className="text-[#1F211F]">000000</span>
                </p>
              </div>
              <button
                type="submit"
                data-testid="auth-verify-btn"
                className="w-full bg-[#1F211F] text-[#FAFAF5] hover:bg-[#3A3D3A] rounded-full py-3.5 text-sm transition-all duration-300"
              >
                Verify & continue
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-xs text-[#5C5F5C] hover:text-[#1F211F] transition"
              >
                ← Change email
              </button>
            </form>
          )}

          {step === 1 && (
            <div className="mt-6 text-center text-xs text-[#5C5F5C]">
              {mode === "login" ? (
                <>
                  New to Lumière?{" "}
                  <button
                    onClick={() => setMode("signup")}
                    data-testid="auth-switch-signup"
                    className="text-[#1F211F] underline underline-offset-4"
                  >
                    Create a space
                  </button>
                </>
              ) : (
                <>
                  Already a client?{" "}
                  <button
                    onClick={() => setMode("login")}
                    data-testid="auth-switch-login"
                    className="text-[#1F211F] underline underline-offset-4"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
