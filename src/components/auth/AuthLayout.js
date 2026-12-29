
import Link from "next/link";
import {HeartPulse, ShieldCheck, CalendarCheck, Activity, Plus,} from "lucide-react";

export default function AuthLayout({title, description, children,}) {
  return (
    <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 lg:p-8">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden min-h-[650px]">

        {/* Left Side - Form */}
        <div className="flex flex-col px-6 py-10 sm:px-12 lg:px-16">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 w-fit mb-12"
          >
            <div className="bg-[#087F8C] text-white p-2.5 rounded-xl">
              <HeartPulse size={25} />
            </div>

            <span className="text-2xl font-bold text-[#172B4D]">
              Medi<span className="text-[#087F8C]">Book</span>
            </span>
          </Link>

          {/* Form Heading */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#172B4D] mb-3">
              {title}
            </h1>

            <p className="text-slate-500 leading-relaxed">
              {description}
            </p>
          </div>

          {/* Form */}
          <div className="w-full">
            {children}
          </div>

          {/* Footer */}
          <p className="text-xs text-slate-400 mt-auto pt-10 text-center">
            © 2026 MediBook. All rights reserved.
          </p>
        </div>

        {/* Right Side - Healthcare Illustration */}
        <div className="hidden lg:flex relative bg-[#087F8C] items-center justify-center p-12 overflow-hidden">

          {/* Decorative Circles */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10" />
          <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-white/10" />

          <div className="relative z-10 max-w-md text-center">

            {/* Medical Illustration */}
            <div className="relative mx-auto w-72 h-72 flex items-center justify-center mb-10">

              <div className="absolute inset-0 bg-white/10 rounded-full" />
              <div className="absolute inset-8 bg-white/10 rounded-full" />

              <div className="relative bg-white rounded-3xl w-44 h-44 flex items-center justify-center shadow-2xl">
                <HeartPulse
                  size={90}
                  strokeWidth={1.5}
                  className="text-[#087F8C]"
                />

                <div className="absolute -top-5 -right-5 bg-[#39A98A] rounded-2xl p-3 shadow-lg">
                  <Plus size={28} className="text-white" />
                </div>

                <div className="absolute -bottom-5 -left-5 bg-[#D9F3ED] rounded-2xl p-3 shadow-lg">
                  <Activity size={27} className="text-[#087F8C]" />
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white mb-4">
              Your Health, Our Priority.
            </h2>

            <p className="text-teal-50 leading-relaxed mb-10">
              Manage your appointments, connect with healthcare
              professionals, and take control of your health journey
              with MediBook.
            </p>

            <div className="flex flex-col gap-4 text-left">

              <div className="flex items-center gap-3 text-white">
                <ShieldCheck size={22} />
                <span className="text-sm">
                  Secure and reliable healthcare access
                </span>
              </div>

              <div className="flex items-center gap-3 text-white">
                <CalendarCheck size={22} />
                <span className="text-sm">
                  Easy and convenient appointment booking
                </span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
