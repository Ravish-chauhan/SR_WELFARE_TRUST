"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    COURSES,
    COURSE_CATEGORIES,
    PARAMEDICAL_FIELDS,
    Course,
} from "@/data/coursesData";
import {
    Search,
    Clock,
    Award,
    BookOpen,
    CheckCircle2,
    Briefcase,
    Phone,
    X,
    Send,
    Loader2,
    Calendar,
    GraduationCap,
    HelpCircle,
    ChevronDown,
    ChevronUp,
    Sparkles,
    MessageCircle,
    MapPin,
    ArrowRight,
    Users
} from "lucide-react";

export default function CoursesPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCourseForModal, setSelectedCourseForModal] = useState<Course | null>(null);
    const [detailCourse, setDetailCourse] = useState<Course | null>(null);

    // Form states
    const initialFormState = {
        name: "",
        phone: "",
        email: "",
        city: "",
        course: COURSES[0].title,
        category: COURSES[0].category,
        qualification: "10th Pass",
        paramedicalField: "",
        scienceBackground: "",
        preferredBatch: "Morning (9 AM - 12 PM)",
        message: "",
    };
    const [formOpen, setFormOpen] = useState(false);
    const [formData, setFormData] = useState(initialFormState);
    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const isParamedicalCourse =
        formData.category === "Healthcare & Paramedical" ||
        formData.course.toLowerCase().includes("paramedical");

    // Lock background scroll and listen for Escape key when any modal is open
    useEffect(() => {
        const isModalOpen = formOpen || detailCourse !== null;
        if (isModalOpen) {
            const originalOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";

            const handleKeyDown = (e: KeyboardEvent) => {
                if (e.key === "Escape") {
                    setFormOpen(false);
                    setDetailCourse(null);
                }
            };
            window.addEventListener("keydown", handleKeyDown);

            return () => {
                document.body.style.overflow = originalOverflow;
                window.removeEventListener("keydown", handleKeyDown);
            };
        }
    }, [formOpen, detailCourse]);

    // FAQ state
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    // Filter courses
    const filteredCourses = useMemo(() => {
        return COURSES.filter((c) => {
            const matchesCategory =
                selectedCategory === "all" || c.categorySlug === selectedCategory;
            const matchesSearch =
                c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.skillsLearned.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (c.specializations?.some((sp) => sp.toLowerCase().includes(searchQuery.toLowerCase())) ?? false);
            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchQuery]);

    const handleOpenEnquiry = (course?: Course) => {
        if (course) {
            const isPara = course.categorySlug === "paramedical";
            setFormData((prev) => ({
                ...prev,
                course: course.title,
                category: course.category,
                paramedicalField: isPara ? (prev.paramedicalField || PARAMEDICAL_FIELDS[0]) : "",
                scienceBackground: isPara ? (prev.scienceBackground || "12th PCB (Biology)") : "",
            }));
        }
        setSubmitSuccess(false);
        setSubmitError("");
        setFormOpen(true);
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setSubmitError("");

        const payload = isParamedicalCourse
            ? formData
            : { ...formData, paramedicalField: "", scienceBackground: "" };

        try {
            const res = await fetch("/api/courses/enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) {
                setSubmitError(data.error || "Failed to submit enquiry. Please try again.");
                return;
            }

            setSubmitSuccess(true);
            setFormData(initialFormState);
        } catch {
            setSubmitError("Network error. Please try again or reach out on WhatsApp.");
        } finally {
            setSubmitting(false);
        }
    };

    const faqs = [
        {
            q: "Who is eligible to enroll in these vocational courses?",
            a: "Our courses are open to everyone! Most programs (like Silayi, Basic Computing, Makeup, and Mehendi) welcome beginners of all educational backgrounds. Intermediate and career programs like Tally GST, Graphic Designing, or Paramedical Sciences welcome 10th or 12th pass students (Science/PCB is preferred for Paramedical lab tracks, with full counseling provided). Age is no barrier."
        },
        {
            q: "How are the classes scheduled and conducted?",
            a: "Classes are held regularly with flexible batch options including morning, afternoon, and weekend sessions to accommodate working students and homemakers."
        },
        {
            q: "Will I receive a recognized certificate upon completion?",
            a: "Yes! Every student who completes the syllabus and practical assessments receives an official SR Welfare Trust Course Completion Certificate, which is recognized by local employers, boutique owners, and service agencies."
        },
        {
            q: "Do you help with job placements or setting up a business?",
            a: "Absolutely! We provide resume drafting, interview practice, local enterprise placements, and guidance on setting up your own home boutique, electronics repair shop, or freelance client business."
        },
        {
            q: "Can I attend counseling before confirming enrollment?",
            a: "Yes. You can visit our training center for a 1-day counseling session to experience the workshop, meet our instructors, and see the hands-on equipment firsthand."
        }
    ];

    return (
        <div className="min-h-screen bg-[#fafcfc] text-[#1a3a3a] flex flex-col font-[family-name:var(--font-body)]">
            <TopBar />
            <Navbar />

            {/* Hero Section */}
            <header className="relative bg-gradient-to-b from-[#2b7a78]/10 via-[#fafcfc] to-[#fafcfc] pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-black/[0.04] overflow-hidden">
                {/* Background decorative blurs */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-[#2b7a78]/15 via-[#d4868e]/15 to-[#3aafa9]/15 blur-3xl pointer-events-none rounded-full" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#1a3a3a] tracking-tight font-[family-name:var(--font-heading)] max-w-4xl mx-auto leading-[1.15]">
                        Learn Industry Skills. <br className="hidden sm:inline" />
                        <span className="bg-gradient-to-r from-[#2b7a78] via-[#1a5c5a] to-[#d4868e] bg-clip-text text-transparent">
                            Earn Recognized Certification.
                        </span>
                    </h1>

                    <p className="mt-4 sm:mt-6 text-base sm:text-lg text-[#4a6e6e] max-w-2xl mx-auto leading-relaxed">
                        Practical, hands-on vocational and paramedical courses designed to create immediate employment, self-reliance, and career growth. Choose from {COURSES.length} industry-aligned courses.
                    </p>

                    {/* Quick CTA buttons */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                        <a
                            href="#course-list"
                            className="px-6 sm:px-8 py-3.5 bg-gradient-to-r from-[#2b7a78] to-[#1a5c5a] hover:from-[#1a5c5a] hover:to-[#2b7a78] text-white font-bold text-sm uppercase tracking-wider rounded-full shadow-lg shadow-[#2b7a78]/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                        >
                            Explore All Courses
                        </a>
                        <button
                            type="button"
                            onClick={() => handleOpenEnquiry()}
                            className="px-6 sm:px-8 py-3.5 bg-white hover:bg-slate-50 text-[#2b7a78] border border-[#2b7a78]/30 font-bold text-sm uppercase tracking-wider rounded-full shadow-sm hover:shadow active:scale-95 transition-all duration-150 flex items-center gap-2 cursor-pointer touch-manipulation select-none"
                        >
                            <Phone className="w-4 h-4 text-[#d4868e]" />
                            Book Counseling
                        </button>
                    </div>
                </div>
            </header>

            {/* Courses Catalog Section */}
            <section id="course-list" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
                {/* Search & Category Filter Toolbar */}
                <div className="space-y-5 mb-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a3a3a] font-[family-name:var(--font-heading)]">
                                Available Courses
                            </h2>
                            <p className="text-sm text-[#4a6e6e] mt-0.5">
                                Showing {filteredCourses.length} of {COURSES.length} certified courses
                            </p>
                        </div>

                        {/* Search Input */}
                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7fa0a0]" />
                            <input
                                type="text"
                                placeholder="Search courses, skills, topics..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#2b7a78]/20 rounded-xl text-sm placeholder:text-[#7fa0a0] focus:outline-none focus:border-[#2b7a78] focus:ring-2 focus:ring-[#2b7a78]/20 shadow-sm"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                        {COURSE_CATEGORIES.map((cat) => {
                            const isSelected = selectedCategory === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap flex items-center gap-2 ${
                                        isSelected
                                            ? "bg-[#2b7a78] text-white shadow-md shadow-[#2b7a78]/20"
                                            : "bg-white text-[#4a6e6e] hover:bg-[#2b7a78]/5 border border-slate-200"
                                    }`}
                                >
                                    <span>{cat.label}</span>
                                    <span
                                        className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                                            isSelected ? "bg-white/25 text-white" : "bg-slate-100 text-slate-500"
                                        }`}
                                    >
                                        {cat.count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Course Grid */}
                {filteredCourses.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200 p-8">
                        <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-slate-700">No courses match your search</h3>
                        <p className="text-sm text-slate-500 mt-1">
                            Try adjusting your search terms or filter category to see available courses.
                        </p>
                        <button
                            onClick={() => {
                                setSelectedCategory("all");
                                setSearchQuery("");
                            }}
                            className="mt-4 px-5 py-2 bg-[#2b7a78] text-white text-xs font-bold uppercase rounded-lg hover:bg-[#1a5c5a] transition-all"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {filteredCourses.map((course) => (
                            <div
                                key={course.id}
                                className="bg-white rounded-3xl overflow-hidden border border-black/[0.06] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)] transition-all duration-300 flex flex-col group lg:hover:-translate-y-1"
                            >
                                {/* Image Container */}
                                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-100">
                                    <Image
                                        src={course.image}
                                        alt={course.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        loading="eager"
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                                    {/* Category & Badge */}
                                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                                        <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#1a3a3a] shadow-sm">
                                            {course.category}
                                        </span>
                                        <span className="px-2.5 py-1 rounded-full bg-[#d4868e] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                                            {course.badge}
                                        </span>
                                    </div>

                                    {/* Duration Pill at bottom of image */}
                                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs font-medium bg-black/50 backdrop-blur-md px-3 py-1 rounded-full">
                                        <Clock className="w-3.5 h-3.5 text-[#3aafa9]" />
                                        <span>{course.duration}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-[#1a3a3a] group-hover:text-[#2b7a78] transition-colors leading-snug font-[family-name:var(--font-heading)]">
                                            {course.title}
                                        </h3>
                                        <p className="mt-2 text-xs sm:text-sm text-[#4a6e6e] line-clamp-2 leading-relaxed">
                                            {course.summary}
                                        </p>

                                        {/* Key Highlights */}
                                        <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#7fa0a0]">Key Modules & Highlights</p>
                                            {course.highlights.slice(0, 3).map((hl, i) => (
                                                <div key={i} className="flex items-start gap-2 text-xs text-[#1a3a3a]">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2b7a78] flex-shrink-0 mt-0.5" />
                                                    <span className="line-clamp-1">{hl}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Meta Pills */}
                                        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-[11px]">
                                            <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                                                {course.level}
                                            </span>
                                            <span className="px-2.5 py-0.5 rounded-md bg-[#2b7a78]/10 text-[#2b7a78] font-semibold">
                                                {course.mode}
                                            </span>
                                            {course.specializations && course.specializations.length > 0 && (
                                                <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                                                    {course.specializations.length} Fields Available
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setDetailCourse(course)}
                                            className="flex-1 py-2.5 px-3 bg-slate-100 hover:bg-slate-200 active:scale-95 text-[#1a3a3a] text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-150 text-center cursor-pointer touch-manipulation select-none"
                                        >
                                            View Syllabus
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleOpenEnquiry(course)}
                                            className="group/btn flex-1 py-2.5 px-3 bg-gradient-to-r from-[#2b7a78] to-[#1a5c5a] hover:from-[#1a5c5a] hover:to-[#2b7a78] active:scale-95 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md shadow-[#2b7a78]/20 hover:shadow-lg transition-all duration-150 text-center flex items-center justify-center gap-1 cursor-pointer touch-manipulation select-none"
                                        >
                                            <span>Enquire Now</span>
                                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 pointer-events-none" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Why Choose SR Welfare Trust Courses */}
            <section className="bg-white py-16 sm:py-20 border-y border-black/[0.05]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#d4868e]">Skill Development Pillars</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a3a3a] font-[family-name:var(--font-heading)] mt-2">
                            Why Study With SR Welfare Trust?
                        </h2>
                        <p className="text-sm sm:text-base text-[#4a6e6e] mt-3">
                            We don&apos;t just teach theory; we prepare you for real-world earning, whether you want a stable job or want to launch your own business.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                icon: BookOpen,
                                title: "100% Practical Learning",
                                desc: "No boring textbook memorization. Every student works directly on sewing machines, computers, medical lab tools, makeup kits, or automotive tools."
                            },
                            {
                                icon: Award,
                                title: "Recognized Certification",
                                desc: "Receive an authorized certificate of completion that validates your training for employment and career opportunities."
                            },
                            {
                                icon: Users,
                                title: "Expert Caring Mentors",
                                desc: "Experienced industry trainers and master artisans who guide you patiently at your own pace, answering every doubt."
                            },
                            {
                                icon: Briefcase,
                                title: "Career & Business Guidance",
                                desc: "Get dedicated guidance with resume building, finding local jobs, customer acquisition, or starting your own home salon or shop."
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-[#f0f8f7] rounded-3xl p-6 border border-[#2b7a78]/15 hover:border-[#2b7a78]/30 transition-all">
                                <div className="w-12 h-12 rounded-2xl bg-[#2b7a78] text-white flex items-center justify-center mb-4 shadow-md shadow-[#2b7a78]/20">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-[#1a3a3a]">{item.title}</h3>
                                <p className="text-xs sm:text-sm text-[#4a6e6e] mt-2 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQs Accordion */}
            <section className="py-16 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="text-center mb-10">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#2b7a78]">Got Questions?</span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1a3a3a] font-[family-name:var(--font-heading)] mt-2">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq, idx) => {
                        const isOpen = openFaq === idx;
                        return (
                            <div
                                key={idx}
                                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all shadow-sm"
                            >
                                <button
                                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                                    className="w-full flex items-center justify-between p-5 text-left font-bold text-[#1a3a3a] text-sm sm:text-base hover:text-[#2b7a78] transition-colors"
                                >
                                    <span>{faq.q}</span>
                                    {isOpen ? (
                                        <ChevronUp className="w-4 h-4 text-[#2b7a78] flex-shrink-0" />
                                    ) : (
                                        <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                                    )}
                                </button>
                                {isOpen && (
                                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#4a6e6e] leading-relaxed border-t border-slate-100 pt-3">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Bottom Helpline & WhatsApp CTA Banner */}
            <section className="bg-gradient-to-r from-[#1a5c5a] via-[#2b7a78] to-[#1a5c5a] text-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                    <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold font-[family-name:var(--font-heading)]">
                            Need Help Deciding The Right Course?
                        </h3>
                        <p className="text-white/80 text-sm mt-1 max-w-xl">
                            Speak to our friendly academic counselor today. We guide you according to your interests and career goals.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => handleOpenEnquiry()}
                            className="px-6 py-3 bg-white text-[#1a5c5a] font-bold text-xs uppercase tracking-wider rounded-full shadow hover:bg-slate-100 active:scale-95 transition-all duration-150 cursor-pointer"
                        >
                            Request A Call Back
                        </button>
                        <a
                            href="https://wa.me/918920233946?text=Hello%20SR%20Welfare%20Trust,%20I%20would%20like%20to%20know%20more%20about%20the%20vocational%20courses."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider rounded-full shadow flex items-center gap-2 transition-all"
                        >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp Us
                        </a>
                    </div>
                </div>
            </section>

            {/* Course Details Modal Drawer */}
            {detailCourse && (
                <div
                    className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4 overscroll-contain animate-modal-backdrop"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setDetailCourse(null);
                    }}
                >
                    <div className="bg-white rounded-t-[28px] sm:rounded-3xl max-w-2xl w-full max-h-[92dvh] sm:max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-modal-panel">
                        {/* Header Image */}
                        <div className="relative h-44 sm:h-64 w-full bg-slate-900 shrink-0">
                            <Image
                                src={detailCourse.image}
                                alt={detailCourse.title}
                                fill
                                loading="eager"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30" />

                            {/* Mobile Drag Indicator Pill */}
                            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 h-1 bg-white/40 rounded-full sm:hidden z-10" />

                            {/* Prominent Close Button */}
                            <button
                                onClick={() => setDetailCourse(null)}
                                aria-label="Close details"
                                className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-black/60 hover:bg-black/80 active:scale-95 text-white flex items-center justify-center transition-all shadow-lg border border-white/20 z-10 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="absolute bottom-3.5 left-5 right-5 sm:bottom-4 sm:left-6 sm:right-6">
                                <span className="px-2.5 py-0.5 rounded-full bg-[#d4868e] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                                    {detailCourse.category}
                                </span>
                                <h3 className="text-lg sm:text-2xl font-black text-white mt-1 font-[family-name:var(--font-heading)] line-clamp-2">
                                    {detailCourse.title}
                                </h3>
                            </div>
                        </div>

                        {/* Modal Body - Touch finger scrolling with NO visible scrollbar */}
                        <div className="p-5 sm:p-8 space-y-5 overflow-y-auto flex-1 overscroll-contain no-scrollbar scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden touch-pan-y">
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7fa0a0]">About The Course</h4>
                                <p className="text-xs sm:text-sm text-[#4a6e6e] mt-1.5 leading-relaxed">
                                    {detailCourse.description}
                                </p>
                            </div>

                            {/* Meta Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 bg-slate-50 p-3.5 sm:p-4 rounded-2xl border border-slate-100 text-xs">
                                <div>
                                    <p className="text-slate-400 font-bold uppercase text-[10px]">Duration</p>
                                    <p className="font-bold text-[#1a3a3a] mt-0.5">{detailCourse.duration}</p>
                                </div>
                                <div>
                                    <p className="text-slate-400 font-bold uppercase text-[10px]">Mode</p>
                                    <p className="font-bold text-[#1a3a3a] mt-0.5">{detailCourse.mode}</p>
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <p className="text-slate-400 font-bold uppercase text-[10px]">Eligibility</p>
                                    <p className="font-bold text-[#1a3a3a] mt-0.5">{detailCourse.eligibility}</p>
                                </div>
                            </div>

                            {/* Syllabus Highlights */}
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7fa0a0] mb-2.5">
                                    Detailed Curriculum & Modules
                                </h4>
                                <div className="space-y-2">
                                    {detailCourse.highlights.map((hl, idx) => (
                                        <div key={idx} className="flex items-start gap-2.5 text-xs text-[#1a3a3a]">
                                            <CheckCircle2 className="w-4 h-4 text-[#2b7a78] shrink-0 mt-0.5" />
                                            <span>{hl}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Specializations / Fields Available (e.g. Paramedical streams) */}
                            {detailCourse.specializations && detailCourse.specializations.length > 0 && (
                                <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4">
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
                                        Specializations &amp; Fields Available
                                    </h4>
                                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                        {detailCourse.specializations.map((spec, idx) => (
                                            <span key={idx} className="px-2.5 py-1 bg-white text-emerald-800 border border-emerald-200 text-xs font-semibold rounded-lg shadow-xs">
                                                {spec}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Skills Learned */}
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7fa0a0] mb-2">
                                    Key Skills You Will Master
                                </h4>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                    {detailCourse.skillsLearned.map((skill, idx) => (
                                        <span key={idx} className="px-2.5 py-1 bg-[#2b7a78]/10 text-[#2b7a78] text-xs font-semibold rounded-lg">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Career Opportunities */}
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7fa0a0] mb-2">
                                    Career Opportunities & Job Roles
                                </h4>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                    {detailCourse.careerOpportunities.map((role, idx) => (
                                        <span key={idx} className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-medium rounded-lg">
                                            {role}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Certification Notice */}
                            <div className="bg-[#f0f8f7] border border-[#2b7a78]/20 rounded-2xl p-3.5 sm:p-4 flex items-center gap-3">
                                <Award className="w-6 h-6 text-[#2b7a78] shrink-0" />
                                <div>
                                    <p className="text-xs font-bold text-[#1a3a3a]">Certification Included</p>
                                    <p className="text-[11px] text-[#4a6e6e] mt-0.5">{detailCourse.certification}</p>
                                </div>
                            </div>

                            {/* Bottom CTA & Close Option */}
                            <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const c = detailCourse;
                                        setDetailCourse(null);
                                        handleOpenEnquiry(c);
                                    }}
                                    className="group/btn w-full sm:flex-1 py-3.5 bg-gradient-to-r from-[#2b7a78] to-[#1a5c5a] hover:from-[#1a5c5a] hover:to-[#2b7a78] active:scale-[0.98] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all duration-150 text-center flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation select-none"
                                >
                                    <span>Apply For This Course Now</span>
                                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                                </button>
                                <button
                                    onClick={() => setDetailCourse(null)}
                                    className="w-full sm:w-auto px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors text-center cursor-pointer"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Course Enquiry Modal */}
            {formOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4 overscroll-contain animate-modal-backdrop"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setFormOpen(false);
                    }}
                >
                    <div className="bg-white rounded-t-[28px] sm:rounded-3xl max-w-lg w-full max-h-[92dvh] sm:max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-modal-panel">
                        {/* Sticky Header - NEVER scrolls away on phone! */}
                        <div className="bg-gradient-to-r from-[#2b7a78] to-[#1a5c5a] px-5 py-4 sm:p-6 text-white shrink-0 sticky top-0 z-20 shadow-md">
                            {/* Mobile Drag Indicator Pill */}
                            <div className="w-12 h-1 bg-white/35 rounded-full mx-auto mb-2.5 sm:hidden" />

                            <div className="flex items-start justify-between gap-3">
                                <div className="pr-2">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-200 block">
                                        SR Welfare Trust Course Registration
                                    </span>
                                    <h3 className="text-lg sm:text-xl font-bold font-[family-name:var(--font-heading)] mt-0.5 leading-snug">
                                        Course Enquiry & Admission Form
                                    </h3>
                                    <p className="text-xs text-white/80 mt-0.5 hidden sm:block">
                                        Fill out this form and our academic counselor will contact you.
                                    </p>
                                </div>
                                {/* Prominent, thumb-friendly Close Button */}
                                <button
                                    onClick={() => setFormOpen(false)}
                                    aria-label="Close form"
                                    className="w-10 h-10 min-w-[40px] min-h-[40px] rounded-full bg-white/20 hover:bg-white/30 active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm shrink-0"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Scrollable Form Body - Finger Touch Scrolling with NO visible sliding bar/scrollbar! */}
                        <div className="p-5 pb-8 sm:p-7 overflow-y-auto flex-1 overscroll-contain no-scrollbar scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden touch-pan-y">
                            {submitSuccess ? (
                                <div className="text-center py-8 space-y-4">
                                    <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                                        <CheckCircle2 className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-xl font-bold text-[#1a3a3a]">Enquiry Submitted Successfully!</h4>
                                    <p className="text-xs sm:text-sm text-[#4a6e6e] max-w-sm mx-auto leading-relaxed">
                                        Thank you for your interest! Your details have been received and sent to our admin team. Our academic counselor will call you within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => setFormOpen(false)}
                                        className="mt-4 w-full sm:w-auto px-8 py-3 bg-[#2b7a78] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#1a5c5a] transition-all shadow-md cursor-pointer"
                                    >
                                        Close Window
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleFormSubmit} className="space-y-4 pb-2">
                                    {submitError && (
                                        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-medium">
                                            {submitError}
                                        </div>
                                    )}

                                    {/* Select Course */}
                                    <div>
                                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                            Selected Course *
                                        </label>
                                        <select
                                            value={formData.course}
                                            onChange={(e) => {
                                                const found = COURSES.find((c) => c.title === e.target.value);
                                                const nextCategory = found?.category || formData.category;
                                                const isPara = found?.categorySlug === "paramedical";
                                                setFormData({
                                                    ...formData,
                                                    course: e.target.value,
                                                    category: nextCategory,
                                                    paramedicalField: isPara ? (formData.paramedicalField || PARAMEDICAL_FIELDS[0]) : "",
                                                    scienceBackground: isPara ? (formData.scienceBackground || "12th PCB (Biology)") : "",
                                                });
                                            }}
                                            required
                                            className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] focus:bg-white shadow-sm"
                                        >
                                            {COURSES.map((c) => (
                                                <option key={c.id} value={c.title}>
                                                    {c.title} ({c.duration})
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Paramedical-Specific Fields */}
                                    {isParamedicalCourse && (
                                        <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
                                            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                                                Paramedical Program Preferences
                                            </p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <div>
                                                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                                        Paramedical Field / Track *
                                                    </label>
                                                    <select
                                                        value={formData.paramedicalField}
                                                        onChange={(e) => setFormData({ ...formData, paramedicalField: e.target.value })}
                                                        required
                                                        className="w-full px-3 py-2.5 bg-white border border-emerald-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] shadow-sm"
                                                    >
                                                        {PARAMEDICAL_FIELDS.map((field) => (
                                                            <option key={field} value={field}>
                                                                {field}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                                        Academic / Science Stream
                                                    </label>
                                                    <select
                                                        value={formData.scienceBackground}
                                                        onChange={(e) => setFormData({ ...formData, scienceBackground: e.target.value })}
                                                        className="w-full px-3 py-2.5 bg-white border border-emerald-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] shadow-sm"
                                                    >
                                                        <option value="12th PCB (Biology)">12th PCB (Biology)</option>
                                                        <option value="12th Other Stream (PCM / Arts / Commerce)">12th Other Stream</option>
                                                        <option value="10th Pass">10th Pass</option>
                                                        <option value="Graduate">Graduate</option>
                                                        <option value="Healthcare Volunteer / Experience">Healthcare Experience</option>
                                                        <option value="Other">Other</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Full Name & Phone Number */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <div>
                                            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="e.g. Priya Sharma"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] focus:bg-white shadow-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                                Phone Number (WhatsApp) *
                                            </label>
                                            <input
                                                type="tel"
                                                placeholder="e.g. 9876543210"
                                                required
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] focus:bg-white shadow-sm"
                                            />
                                        </div>
                                    </div>

                                    {/* City & Email */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <div>
                                            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                                City / Area *
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="e.g. Masuri, Ghaziabad"
                                                required
                                                value={formData.city}
                                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] focus:bg-white shadow-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                                Email Address (Optional)
                                            </label>
                                            <input
                                                type="email"
                                                placeholder="e.g. priya@gmail.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] focus:bg-white shadow-sm"
                                            />
                                        </div>
                                    </div>

                                    {/* Education & Preferred Batch */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <div>
                                            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                                Highest Qualification
                                            </label>
                                            <select
                                                value={formData.qualification}
                                                onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                                                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] focus:bg-white shadow-sm"
                                            >
                                                <option value="Under 8th">Under 8th</option>
                                                <option value="8th Pass">8th Pass</option>
                                                <option value="10th Pass">10th Pass</option>
                                                <option value="12th Pass">12th Pass</option>
                                                <option value="Graduate">Graduate</option>
                                                <option value="Homemaker">Homemaker</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                                Preferred Batch Timing
                                            </label>
                                            <select
                                                value={formData.preferredBatch}
                                                onChange={(e) => setFormData({ ...formData, preferredBatch: e.target.value })}
                                                className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] focus:bg-white shadow-sm"
                                            >
                                                <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                                                <option value="Afternoon (1 PM - 4 PM)">Afternoon (1 PM - 4 PM)</option>
                                                <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                                                <option value="Weekend Special">Weekend Special</option>
                                                <option value="Flexible">Flexible</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Questions / Message */}
                                    <div>
                                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4a6e6e] mb-1">
                                            Any Questions or Specific Requirements? (Optional)
                                        </label>
                                        <textarea
                                            rows={2}
                                            placeholder="Ask anything about timings, batch schedules, or course details..."
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-base sm:text-sm text-[#1a3a3a] focus:outline-none focus:border-[#2b7a78] focus:bg-white resize-none shadow-sm"
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full py-3.5 bg-gradient-to-r from-[#2b7a78] to-[#1a5c5a] hover:from-[#1a5c5a] hover:to-[#2b7a78] active:scale-[0.98] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                                    >
                                        {submitting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>Submitting Enquiry...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4" />
                                                <span>Submit Admission Enquiry</span>
                                            </>
                                        )}
                                    </button>

                                    {/* Explicit Secondary Close Button */}
                                    <button
                                        type="button"
                                        onClick={() => setFormOpen(false)}
                                        className="w-full py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-800 active:bg-slate-100 rounded-xl transition-colors text-center cursor-pointer flex items-center justify-center gap-1.5"
                                    >
                                        <X className="w-3.5 h-3.5" />
                                        <span>Cancel & Close</span>
                                    </button>

                                    <p className="text-[10px] text-center text-slate-400">
                                        🔒 Your contact info is secure with SR Welfare Trust and will only be used to answer your educational inquiry.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
}
