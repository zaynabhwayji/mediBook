"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Search,
    ShieldCheck,
    CalendarCheck,
    UserRound,
    HeartPulse,
    Star,
} from "lucide-react";

import { getDoctors } from "@/lib/api";

export default function Home() {
   const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("");

    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);

    // Fetch all doctors when the page loads
    useEffect(() => {
        async function fetchDoctors() {
            try {
                setLoading(true);
                setError("");

                const data = await getDoctors("", "");

                setDoctors(
                    Array.isArray(data)
                        ? data
                        : data.doctors || []
                );
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchDoctors();
    }, []);

    // Search doctors by name and specialty
    async function handleSearch(e) {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setSearched(true);

            const data = await getDoctors(search, specialty);

            setDoctors(
                Array.isArray(data)
                    ? data
                    : data.doctors || []
            );
        } catch (err) {
            setError(err.message);
            setDoctors([]);
        } finally {
            setLoading(false);
        }
    }

  return (
        <section className="overflow-hidden bg-[#F8FAFC]">

            {/* Hero content */}
            <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

                {/* Left content */}
                <div>
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#D9F3ED] px-4 py-2 text-sm font-semibold text-[#087F8C]">
                        <HeartPulse size={17} />
                        Your Health, Our Priority
                    </div>

                    <h1 className="max-w-xl text-5xl font-extrabold leading-tight tracking-tight text-[#172B4D] md:text-6xl">
                        Your Health,
                        <span className="block text-[#087F8C]">
                            Our Priority.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-lg leading-8 text-slate-500">
                        Find trusted doctors, explore medical specialties,
                        and book your appointments with ease. Your journey
                        to better health starts here.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            href="#search"
                            className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-7 py-4 font-semibold text-white shadow-lg shadow-teal-900/10 transition hover:-translate-y-1 hover:bg-[#066B76]"
                        >
                            Book an Appointment
                            <ArrowRight size={19} />
                        </Link>
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                            <ShieldCheck size={19} className="text-[#39A98A]" />
                            Trusted Healthcare
                        </div>

                        <div className="flex items-center gap-2">
                            <CalendarCheck size={19} className="text-[#39A98A]" />
                            Easy Scheduling
                        </div>
                    </div>
                </div>

                {/* Right illustration */}
                <div className="relative mx-auto w-full max-w-lg">

                    <div className="absolute inset-8 rounded-full bg-[#D9F3ED] blur-3xl" />

                    <div className="relative rounded-[2.5rem] border border-white bg-gradient-to-br from-[#D9F3ED] to-[#EAF7F4] p-8 shadow-xl shadow-teal-900/5">

                        <div className="absolute right-8 top-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#39A98A] shadow-md">
                            <HeartPulse size={30} />
                        </div>

                        <div className="flex min-h-[340px] flex-col items-center justify-center">

                            <div className="relative flex h-56 w-56 items-center justify-center rounded-full bg-white shadow-inner">
                                <div className="absolute inset-4 rounded-full bg-[#D9F3ED]" />

                                <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-[#087F8C] text-white shadow-lg">
                                    <UserRound size={85} strokeWidth={1.3} />
                                </div>

                                <div className="absolute -bottom-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#087F8C] shadow-lg">
                                    <HeartPulse size={30} />
                                </div>
                            </div>

                            <div className="mt-8 text-center">
                                <h3 className="text-2xl font-bold text-[#172B4D]">
                                    Better Care,
                                    Better Living.
                                </h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    Healthcare made simple and accessible.
                                </p>
                            </div>
                        </div>

                        {/* Floating appointment card */}
                        <div className="absolute -left-5 top-20 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-[#D9F3ED] p-3 text-[#087F8C]">
                                    <CalendarCheck size={22} />
                                </div>

                                <div>
                                    <p className="text-xs text-slate-400">
                                        Appointments
                                    </p>
                                    <p className="font-bold text-[#172B4D]">
                                        Easy Booking
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Floating healthcare card */}
                        <div className="absolute -right-3 bottom-16 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-emerald-50 p-3 text-[#39A98A]">
                                    <Star size={22} />
                                </div>

                                <div>
                                    <p className="text-xs text-slate-400">
                                        Healthcare
                                    </p>
                                    <p className="font-bold text-[#172B4D]">
                                        Patient Focused
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Doctor search */}
            <div
                id="search"
                className="relative z-10 mx-auto max-w-6xl px-6 pb-20"
            >
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60 md:p-8">

                    <div className="mb-5">
                        <h2 className="text-xl font-bold text-[#172B4D]">
                            Find the Right Doctor
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Search for specialists and discover the right care for you.
                        </p>
                    </div>

                    {/* Search form */}
                    <form
                        onSubmit={handleSearch}
                        className="grid gap-4 md:grid-cols-[1fr_1fr_auto]"
                    >

                        {/* Doctor name */}
                        <div className="relative">
                            <UserRound
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Doctor name..."
                                aria-label="Doctor name"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#087F8C] focus:ring-2 focus:ring-[#087F8C]/10 text-[#172B4D]"
                            />
                        </div>

                        {/* Specialty */}
                        <div className="relative">
                            <HeartPulse
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <select
                                aria-label="Medical specialty"
                                value={specialty}
                                onChange={(e) => setSpecialty(e.target.value)}
                                className="w-full appearance-none rounded-xl border border-slate-200 bg-[#F8FAFC] py-4 pl-12 pr-4 text-sm text-slate-500 outline-none transition focus:border-[#087F8C] focus:ring-2 focus:ring-[#087F8C]/10"
                            >
                                <option value="">All Specialties</option>
                                <option value="Cardiology">Cardiology</option>
                                <option value="Dermatology">Dermatology</option>
                                <option value="Pediatrics">Pediatrics</option>
                                <option value="Dentistry">Dentistry</option>
                                <option value="Neurology">Neurology</option>
                                <option value="General Medicine">General Medicine</option>
                            </select>
                        </div>

                        {/* Search button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#087F8C] px-8 py-4 font-semibold text-white transition hover:bg-[#066B76] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Search size={19} />
                            {loading ? "Searching..." : "Search"}
                        </button>
                    </form>

                    {/* Error message */}
                    {error && (
                        <p className="mt-4 text-sm text-red-500">
                            {error}
                        </p>
                    )}

                    {/* Doctors section */}
                    <div className="mt-8 border-t border-slate-100 pt-6">

                        <div className="mb-5 flex items-center justify-between">
                            <h3 className="font-bold text-[#172B4D]">
                                {searched ? "Search Results" : "Our Doctors"}
                                {!loading && ` (${doctors.length})`}
                            </h3>
                        </div>

                        {/* Loading */}
                        {loading ? (
                            <p className="py-8 text-center text-sm text-slate-500">
                                Loading doctors...
                            </p>
                        ) : error ? null : doctors.length > 0 ? (

                            /* Doctor cards */
                            <div className="grid gap-4 sm:grid-cols-2">

                                {doctors.map((doctor) => (
                                    <Link
                                        key={doctor._id}
                                        href={`/doctors/${doctor._id}`}
                                        className="rounded-xl border border-slate-100 p-5 transition hover:border-[#087F8C] hover:shadow-md"
                                    >
                                        <div className="flex items-start gap-3">

                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D9F3ED] text-[#087F8C]">
                                                <UserRound size={25} />
                                            </div>

                                            <div className="min-w-0">
                                                <h4 className="font-semibold text-[#172B4D]">
                                                    {doctor.user?.name || doctor.name}
                                                </h4>

                                                <p className="mt-1 text-sm text-[#087F8C]">
                                                    {doctor.specialty}
                                                </p>
                                            </div>
                                        </div>

                                        {doctor.bio && (
                                            <p className="mt-3 line-clamp-2 text-sm text-slate-500">
                                                {doctor.bio}
                                            </p>
                                        )}

                                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#087F8C]">
                                            View Profile
                                            <ArrowRight size={15} />
                                        </span>
                                    </Link>
                                ))}

                            </div>

                        ) : (

                            /* No doctors found */
                            <p className="py-8 text-center text-sm text-slate-500">
                                No doctors found. Try another name or specialty.
                            </p>

                        )}

                    </div>
                </div>
            </div>

        </section>

  );
}
