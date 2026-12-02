"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Users, CreditCard, LogOut, Search,
    CheckCircle, XCircle, Loader2, Home,
    Shield, Calendar, Phone, Mail, GraduationCap,
    MapPin, BookOpen, ChevronDown, ChevronUp,
    User, LayoutDashboard, FileText,
    MessageCircle, Trash2, Clock, CheckCircle2,
    Archive
} from "lucide-react";

interface UserData {
    _id: string;
    name: string;
    email: string;
    phone: string;
    city: string;
    state: string;
    gender: string;
    age: number;
    createdAt: string;
}

interface CardData {
    _id: string;
    cardNumber: string;
    discountPercent: number;
    hospitalName: string;
    validUntil: string;
    assignedBy: string;
    isActive: boolean;
    createdAt: string;
    userId: { _id: string; name: string; email: string; phone: string } | string;
}

interface CourseEnquiryData {
    _id: string;
    name: string;
    phone: string;
    email?: string;
    city: string;
    course: string;
    category?: string;
    qualification?: string;
    paramedicalField?: string;
    scienceBackground?: string;
    preferredBatch?: string;
    message?: string;
    status: "pending" | "contacted" | "enrolled" | "cancelled";
    notes?: string;
    createdAt: string;
}

interface StudentData {
    _id: string;
    name: string;
    fatherName: string;
    dob: string;
    gender: string;
    category: string;
    phone: string;
    email?: string;
    street: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    studentClass: string;
    board: string;
    schoolName: string;
    neetAttempt: string;
    paymentProof?: string;
    createdAt: string;
}

interface LeadData {
    _id: string;
    name: string;
    fatherName: string;
    phone: string;
    studentClass: string;
    category: string;
    email?: string;
    createdAt: string;
    isConverted: boolean;
}

export default function AdminPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState<UserData[]>([]);
    const [cards, setCards] = useState<CardData[]>([]);
    const [enquiries, setEnquiries] = useState<CourseEnquiryData[]>([]);
    const [students, setStudents] = useState<StudentData[]>([]);
    const [leads, setLeads] = useState<LeadData[]>([]);

    const [activeTab, setActiveTab] = useState<"overview" | "courses" | "users" | "cards">("overview");

    // Search & Filters for Courses
    const [courseSearch, setCourseSearch] = useState("");
    const [courseStatusFilter, setCourseStatusFilter] = useState<string>("all");
    const [courseNameFilter, setCourseNameFilter] = useState<string>("all");
    const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);
    const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
    const [noteDraft, setNoteDraft] = useState<string>("");
    const [showScholarshipArchive, setShowScholarshipArchive] = useState(false);
    const [expandedStudent, setExpandedStudent] = useState<string | null>(null);

    // Users search
    const [search, setSearch] = useState("");

    // Card assignment modal
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
    const [cardForm, setCardForm] = useState({ discountPercent: "", hospitalName: "", validUntil: "" });
    const [assigning, setAssigning] = useState(false);
    const [assignMsg, setAssignMsg] = useState("");

    useEffect(() => {
        Promise.all([
            fetch("/api/admin/users").then((r) => {
                if (r.status === 403 || r.status === 401) { router.push("/auth/login"); return null; }
                return r.json();
            }),
            fetch("/api/admin/assign-card").then((r) => r.json()),
            fetch("/api/admin/course-enquiries").then((r) => r.json()),
            fetch("/api/admin/scholarship-students").then((r) => r.json()),
            fetch("/api/admin/scholarship-leads").then((r) => r.json()),
        ]).then(([userData, cardData, courseData, studentData, leadData]) => {
            if (userData) setUsers(userData.users || []);
            if (cardData) setCards(cardData.cards || []);
            if (courseData) setEnquiries(courseData.enquiries || []);
            if (studentData) setStudents(studentData.students || []);
            if (leadData) setLeads(leadData.leads || []);
        }).finally(() => setLoading(false));
    }, [router]);

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/");
    };

    const handleUpdateEnquiryStatus = async (id: string, newStatus: string) => {
        setUpdatingStatusId(id);
        try {
            const res = await fetch("/api/admin/course-enquiries", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status: newStatus }),
            });
            if (res.ok) {
                setEnquiries((prev) =>
                    prev.map((e) => (e._id === id ? { ...e, status: newStatus as CourseEnquiryData["status"] } : e))
                );
            }
        } catch (err) {
            console.error("Failed to update status", err);
        } finally {
            setUpdatingStatusId(null);
        }
    };

    const handleSaveNote = async (id: string) => {
        try {
            const res = await fetch("/api/admin/course-enquiries", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, notes: noteDraft }),
            });
            if (res.ok) {
                setEnquiries((prev) =>
                    prev.map((e) => (e._id === id ? { ...e, notes: noteDraft } : e))
                );
                setEditingNoteId(null);
            }
        } catch (err) {
            console.error("Failed to save note", err);
        }
    };

    const handleDeleteEnquiry = async (id: string) => {
        if (!confirm("Are you sure you want to delete this course enquiry?")) return;
        try {
            const res = await fetch(`/api/admin/course-enquiries?id=${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setEnquiries((prev) => prev.filter((e) => e._id !== id));
            }
        } catch (err) {
            console.error("Failed to delete enquiry", err);
        }
    };

    const openAssignModal = (user: UserData) => {
        setSelectedUser(user);
        setCardForm({ discountPercent: "", hospitalName: "", validUntil: "" });
        setAssignMsg("");
        setShowModal(true);
    };

    const handleAssignCard = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedUser) return;
        setAssigning(true);
        setAssignMsg("");
        try {
            const res = await fetch("/api/admin/assign-card", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId: selectedUser._id, ...cardForm }),
            });
            const data = await res.json();
            if (!res.ok) { setAssignMsg("Error: " + data.error); return; }
            setAssignMsg("✓ Card assigned successfully!");
            setCards((prev) => [data.card, ...prev]);
            setTimeout(() => setShowModal(false), 1500);
        } catch {
            setAssignMsg("Network error. Please try again.");
        } finally {
            setAssigning(false);
        }
    };

    const filteredUsers = users.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.phone.includes(search)
    );

    const filteredEnquiries = enquiries.filter((e) => {
        const matchesSearch =
            e.name.toLowerCase().includes(courseSearch.toLowerCase()) ||
            e.phone.includes(courseSearch) ||
            e.course.toLowerCase().includes(courseSearch.toLowerCase()) ||
            e.city.toLowerCase().includes(courseSearch.toLowerCase());
        const matchesStatus =
            courseStatusFilter === "all" || e.status === courseStatusFilter;
        const matchesCourse =
            courseNameFilter === "all" || e.course === courseNameFilter;
        return matchesSearch && matchesStatus && matchesCourse;
    });

    const activeCards = cards.filter(c => c.isActive && new Date(c.validUntil) > new Date()).length;
    const pendingEnquiries = enquiries.filter(e => e.status === "pending").length;

    const inputCls = "w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 text-sm transition-all";

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="w-7 h-7 text-indigo-400 animate-spin" />
                    <p className="text-slate-500 text-sm">Loading admin dashboard...</p>
                </div>
            </div>
        );
    }

    const tabs = [
        { id: "overview", label: "Overview", icon: LayoutDashboard, count: undefined },
        { id: "courses", label: "Course Enquiries", icon: BookOpen, count: enquiries.length },
        { id: "users", label: "Users", icon: Users, count: users.length },
        { id: "cards", label: "Cards", icon: CreditCard, count: cards.length },
    ] as const;

    const uniqueCoursesList = Array.from(new Set(enquiries.map(e => e.course)));

    return (
        <div className="min-h-screen bg-slate-950 text-white">

            {/* Sidebar */}
            <div className="flex">
                <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-slate-900 border-r border-slate-800 fixed top-0 left-0 z-20">
                    {/* Logo */}
                    <div className="px-5 py-5 border-b border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#2b7a78] rounded-lg flex items-center justify-center">
                                <Shield className="w-4 h-4 text-white" />
                            </div>
                            <div>
                                <p className="text-white font-semibold text-sm leading-tight">SR Welfare</p>
                                <p className="text-[#3aafa9] text-xs">Admin Panel</p>
                            </div>
                        </div>
                    </div>
                    {/* Nav */}
                    <nav className="flex-1 px-3 py-4 space-y-1">
                        {tabs.map(({ id, label, icon: Icon, count }) => (
                            <button key={id} onClick={() => setActiveTab(id as typeof activeTab)}
                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === id
                                    ? "bg-[#2b7a78] text-white shadow-lg shadow-[#2b7a78]/25"
                                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                                    }`}>
                                <span className="flex items-center gap-2.5">
                                    <Icon className="w-4 h-4" />
                                    {label}
                                </span>
                                {"count" in { count } && count !== undefined && (
                                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${activeTab === id ? "bg-white/20 text-white" : "bg-slate-700 text-slate-400"}`}>
                                        {count}
                                    </span>
                                )}
                            </button>
                        ))}
                    </nav>
                    {/* Bottom */}
                    <div className="px-3 py-4 border-t border-slate-800 space-y-1">
                        <Link href="/" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                            <Home className="w-4 h-4" /> View Site
                        </Link>
                        <Link href="/courses" target="_blank" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
                            <BookOpen className="w-4 h-4 text-[#3aafa9]" /> Course Page ↗
                        </Link>
                        <button onClick={handleLogout}
                            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all">
                            <LogOut className="w-4 h-4" /> Logout
                        </button>
                    </div>
                </aside>

                {/* Main content */}
                <div className="flex-1 lg:ml-60">
                    {/* Top bar */}
                    <header className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-10">
                        <div>
                            <h1 className="text-white font-semibold capitalize">
                                {activeTab === "overview" ? "Dashboard" : activeTab === "courses" ? "Course Enquiries & Admissions" : activeTab}
                            </h1>
                            <p className="text-slate-500 text-xs">SR Welfare Trust Management</p>
                        </div>
                        {/* Mobile tabs */}
                        <div className="flex items-center gap-2 lg:hidden">
                            {tabs.map(({ id, icon: Icon }) => (
                                <button key={id} onClick={() => setActiveTab(id as typeof activeTab)}
                                    className={`p-2 rounded-lg transition-all ${activeTab === id ? "bg-[#2b7a78] text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}>
                                    <Icon className="w-4 h-4" />
                                </button>
                            ))}
                            <button onClick={handleLogout} className="p-2 rounded-lg text-red-400 hover:bg-red-500/10">
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    </header>

                    <main className="p-4 sm:p-6 max-w-6xl">

                        {/* Overview Tab */}
                        {activeTab === "overview" && (
                            <div className="space-y-6">
                                {/* Stat Cards */}
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                    {[
                                        { label: "Course Enquiries", value: enquiries.length, icon: BookOpen, color: "text-[#3aafa9]", bg: "bg-[#2b7a78]/15", border: "border-[#2b7a78]/30" },
                                        { label: "Pending Follow-ups", value: pendingEnquiries, icon: Clock, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
                                        { label: "Total Users", value: users.length, icon: Users, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
                                        { label: "Active Cards", value: activeCards, icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
                                    ].map(stat => (
                                        <div key={stat.label} className={`bg-slate-900 border ${stat.border} rounded-xl p-5 shadow-sm`}>
                                            <div className={`w-9 h-9 ${stat.bg} rounded-lg flex items-center justify-center mb-3`}>
                                                <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} />
                                            </div>
                                            <div className="text-2xl font-bold text-white">{stat.value}</div>
                                            <div className="text-slate-500 text-xs mt-0.5">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Recent Activity */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    {/* Recent Course Enquiries */}
                                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                                        <div className="flex items-center justify-between mb-4">
                                            <p className="text-white font-semibold text-sm flex items-center gap-2">
                                                <BookOpen className="w-4 h-4 text-[#3aafa9]" />
                                                Recent Course Enquiries
                                            </p>
                                            <button onClick={() => setActiveTab("courses")} className="text-[#3aafa9] text-xs hover:underline">View all →</button>
                                        </div>
                                        <div className="space-y-3">
                                            {enquiries.slice(0, 5).map(e => (
                                                <div key={e._id} className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/60">
                                                    <div className="w-8 h-8 bg-[#2b7a78]/20 rounded-lg flex items-center justify-center text-[#3aafa9] font-bold text-sm flex-shrink-0">
                                                        {e.name.charAt(0)}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-white text-sm font-medium truncate">{e.name}</p>
                                                        <p className="text-slate-400 text-xs truncate">{e.course} · {e.city}</p>
                                                    </div>
                                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                                                        e.status === "enrolled" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" :
                                                        e.status === "contacted" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" :
                                                        e.status === "cancelled" ? "bg-red-500/20 text-red-400 border border-red-500/30" :
                                                        "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                                                    }`}>
                                                        {e.status}
                                                    </span>
                                                </div>
                                            ))}
                                            {enquiries.length === 0 && (
                                                <div className="text-center py-6 text-slate-500 text-sm">
                                                    No course enquiries submitted yet.
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Recent Users */}
                                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                                        <div className="flex items-center justify-between mb-4">
                                            <p className="text-white font-semibold text-sm">Recent Registered Users</p>
                                            <button onClick={() => setActiveTab("users")} className="text-indigo-400 text-xs hover:text-indigo-300">View all →</button>
                                        </div>
                                        <div className="space-y-3">
                                            {users.slice(0, 5).map(u => (
                                                <div key={u._id} className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/60">
                                                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 font-bold text-sm flex-shrink-0">
                                                        {u.name.charAt(0)}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-white text-sm font-medium truncate">{u.name}</p>
                                                        <p className="text-slate-500 text-xs truncate">{u.email}</p>
                                                    </div>
                                                    <span className="text-slate-600 text-xs whitespace-nowrap">{new Date(u.createdAt).toLocaleDateString("en-IN")}</span>
                                                </div>
                                            ))}
                                            {users.length === 0 && <p className="text-slate-600 text-sm text-center py-4">No users yet</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Courses Tab (Replaces Scholarship Tab in Admin UI) */}
                        {activeTab === "courses" && (
                            <div className="space-y-5">
                                {/* Search and Filter Header */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <div className="relative md:col-span-1">
                                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input
                                            type="text"
                                            placeholder="Search by student name, phone, city..."
                                            value={courseSearch}
                                            onChange={(e) => setCourseSearch(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#2b7a78] text-sm"
                                        />
                                    </div>

                                    {/* Status Filter */}
                                    <div>
                                        <select
                                            value={courseStatusFilter}
                                            onChange={(e) => setCourseStatusFilter(e.target.value)}
                                            className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-[#2b7a78]"
                                        >
                                            <option value="all">All Statuses ({enquiries.length})</option>
                                            <option value="pending">Pending Follow-up ({enquiries.filter(e => e.status === "pending").length})</option>
                                            <option value="contacted">Contacted ({enquiries.filter(e => e.status === "contacted").length})</option>
                                            <option value="enrolled">Enrolled / Admitted ({enquiries.filter(e => e.status === "enrolled").length})</option>
                                            <option value="cancelled">Cancelled ({enquiries.filter(e => e.status === "cancelled").length})</option>
                                        </select>
                                    </div>

                                    {/* Course Name Filter */}
                                    <div>
                                        <select
                                            value={courseNameFilter}
                                            onChange={(e) => setCourseNameFilter(e.target.value)}
                                            className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-[#2b7a78]"
                                        >
                                            <option value="all">All Courses Filter</option>
                                            {uniqueCoursesList.map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Quick Metric Pills */}
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                    <button
                                        onClick={() => setCourseStatusFilter("all")}
                                        className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
                                            courseStatusFilter === "all" ? "bg-[#2b7a78] text-white border-[#2b7a78]" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                                        }`}
                                    >
                                        Total: {enquiries.length}
                                    </button>
                                    <button
                                        onClick={() => setCourseStatusFilter("pending")}
                                        className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
                                            courseStatusFilter === "pending" ? "bg-amber-600 text-white border-amber-600" : "bg-slate-900 text-amber-400 border-slate-800 hover:bg-amber-500/10"
                                        }`}
                                    >
                                        Pending: {enquiries.filter(e => e.status === "pending").length}
                                    </button>
                                    <button
                                        onClick={() => setCourseStatusFilter("contacted")}
                                        className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
                                            courseStatusFilter === "contacted" ? "bg-blue-600 text-white border-blue-600" : "bg-slate-900 text-blue-400 border-slate-800 hover:bg-blue-500/10"
                                        }`}
                                    >
                                        Contacted: {enquiries.filter(e => e.status === "contacted").length}
                                    </button>
                                    <button
                                        onClick={() => setCourseStatusFilter("enrolled")}
                                        className={`px-3 py-1.5 rounded-lg border font-medium transition-all ${
                                            courseStatusFilter === "enrolled" ? "bg-emerald-600 text-white border-emerald-600" : "bg-slate-900 text-emerald-400 border-slate-800 hover:bg-emerald-500/10"
                                        }`}
                                    >
                                        Enrolled: {enquiries.filter(e => e.status === "enrolled").length}
                                    </button>
                                </div>

                                {/* Enquiries List */}
                                <div className="space-y-3">
                                    {filteredEnquiries.length === 0 ? (
                                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center">
                                            <BookOpen className="w-9 h-9 text-slate-700 mx-auto mb-2" />
                                            <p className="text-slate-400 text-sm font-medium">No course enquiries found</p>
                                            <p className="text-slate-600 text-xs mt-1">
                                                Enquiries submitted on the website <span className="text-[#3aafa9]">/courses</span> page will appear here instantly.
                                            </p>
                                        </div>
                                    ) : (
                                        filteredEnquiries.map((enquiry) => (
                                            <div
                                                key={enquiry._id}
                                                className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-all space-y-4 shadow-sm"
                                            >
                                                {/* Header row */}
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-[#2b7a78]/20 border border-[#2b7a78]/30 flex items-center justify-center text-[#3aafa9] font-bold text-base flex-shrink-0">
                                                            {enquiry.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2 flex-wrap">
                                                                <h3 className="text-white font-bold text-base">{enquiry.name}</h3>
                                                                <span className="px-2.5 py-0.5 rounded-full bg-[#2b7a78]/20 border border-[#2b7a78]/30 text-[#3aafa9] text-xs font-semibold">
                                                                    {enquiry.course}
                                                                </span>
                                                            </div>
                                                            <p className="text-slate-500 text-xs mt-0.5 flex items-center gap-2">
                                                                <span>City: <strong className="text-slate-300">{enquiry.city}</strong></span>
                                                                <span>•</span>
                                                                <span>Submitted: {new Date(enquiry.createdAt).toLocaleDateString("en-IN")}</span>
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {/* Status Selector & Delete */}
                                                    <div className="flex items-center gap-2">
                                                        <select
                                                            value={enquiry.status}
                                                            disabled={updatingStatusId === enquiry._id}
                                                            onChange={(e) => handleUpdateEnquiryStatus(enquiry._id, e.target.value)}
                                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border focus:outline-none transition-all ${
                                                                enquiry.status === "enrolled" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" :
                                                                enquiry.status === "contacted" ? "bg-blue-500/20 text-blue-400 border-blue-500/30" :
                                                                enquiry.status === "cancelled" ? "bg-red-500/20 text-red-400 border-red-500/30" :
                                                                "bg-amber-500/20 text-amber-400 border-amber-500/30"
                                                            }`}
                                                        >
                                                            <option value="pending" className="bg-slate-900 text-amber-400">Pending</option>
                                                            <option value="contacted" className="bg-slate-900 text-blue-400">Contacted</option>
                                                            <option value="enrolled" className="bg-slate-900 text-emerald-400">Enrolled</option>
                                                            <option value="cancelled" className="bg-slate-900 text-red-400">Cancelled</option>
                                                        </select>

                                                        <button
                                                            onClick={() => handleDeleteEnquiry(enquiry._id)}
                                                            className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                                                            title="Delete enquiry"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Details metadata row */}
                                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs">
                                                    <div>
                                                        <span className="text-slate-500 block text-[10px] uppercase font-bold">Qualification</span>
                                                        <span className="text-slate-300 font-medium">{enquiry.qualification || "Not specified"}</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-slate-500 block text-[10px] uppercase font-bold">Batch Preference</span>
                                                        <span className="text-slate-300 font-medium">{enquiry.preferredBatch || "Flexible"}</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-slate-500 block text-[10px] uppercase font-bold">Email</span>
                                                        <span className="text-slate-300 font-medium truncate block">{enquiry.email || "None"}</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-slate-500 block text-[10px] uppercase font-bold">Category</span>
                                                        <span className="text-slate-300 font-medium">{enquiry.category || "General"}</span>
                                                    </div>
                                                </div>

                                                {/* Paramedical-specific fields if present */}
                                                {(enquiry.paramedicalField || enquiry.scienceBackground) && (
                                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-xs">
                                                        {enquiry.paramedicalField && (
                                                            <div>
                                                                <span className="text-emerald-400/80 block text-[10px] uppercase font-bold">Paramedical Field</span>
                                                                <span className="text-emerald-200 font-medium">{enquiry.paramedicalField}</span>
                                                            </div>
                                                        )}
                                                        {enquiry.scienceBackground && (
                                                            <div>
                                                                <span className="text-emerald-400/80 block text-[10px] uppercase font-bold">Science / Academic Background</span>
                                                                <span className="text-emerald-200 font-medium">{enquiry.scienceBackground}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Message if any */}
                                                {enquiry.message && (
                                                    <div className="p-3 bg-slate-950/40 rounded-lg border border-slate-800 text-xs text-slate-300">
                                                        <span className="text-slate-500 font-bold block mb-0.5 text-[10px] uppercase">Student Question / Message:</span>
                                                        &ldquo;{enquiry.message}&rdquo;
                                                    </div>
                                                )}

                                                {/* Notes section */}
                                                <div className="text-xs">
                                                    {editingNoteId === enquiry._id ? (
                                                        <div className="flex gap-2 items-center mt-2">
                                                            <input
                                                                type="text"
                                                                value={noteDraft}
                                                                onChange={(e) => setNoteDraft(e.target.value)}
                                                                placeholder="Add counselor note (e.g. Call back on Monday at 11am)..."
                                                                className="flex-1 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-white text-xs focus:outline-none focus:border-[#2b7a78]"
                                                            />
                                                            <button
                                                                onClick={() => handleSaveNote(enquiry._id)}
                                                                className="px-3 py-1.5 bg-[#2b7a78] text-white rounded-lg font-bold text-xs"
                                                            >
                                                                Save
                                                            </button>
                                                            <button
                                                                onClick={() => setEditingNoteId(null)}
                                                                className="px-3 py-1.5 bg-slate-800 text-slate-400 rounded-lg text-xs"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center justify-between text-slate-400 pt-1">
                                                            <p className="text-xs">
                                                                <span className="font-semibold text-slate-500">Counselor Note: </span>
                                                                {enquiry.notes ? <span className="text-slate-300 italic">{enquiry.notes}</span> : <span className="text-slate-600">No notes yet</span>}
                                                            </p>
                                                            <button
                                                                onClick={() => {
                                                                    setEditingNoteId(enquiry._id);
                                                                    setNoteDraft(enquiry.notes || "");
                                                                }}
                                                                className="text-[#3aafa9] hover:underline text-[11px]"
                                                            >
                                                                {enquiry.notes ? "Edit Note" : "+ Add Note"}
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Contact Actions Footer */}
                                                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                                                    <a
                                                        href={`tel:${enquiry.phone}`}
                                                        className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                                                    >
                                                        <Phone className="w-3.5 h-3.5 text-[#3aafa9]" />
                                                        Call {enquiry.phone}
                                                    </a>
                                                    <a
                                                        href={`https://wa.me/91${enquiry.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                                                            `Hello ${enquiry.name}, this is from SR Welfare Trust regarding your enquiry for the ${enquiry.course}. How can we assist you with admission?`
                                                        )}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-3.5 py-1.5 bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border border-[#25D366]/30"
                                                    >
                                                        <MessageCircle className="w-3.5 h-3.5" />
                                                        WhatsApp Student
                                                    </a>
                                                    {enquiry.email && (
                                                        <a
                                                            href={`mailto:${enquiry.email}?subject=${encodeURIComponent(`Admission Enquiry: ${enquiry.course} - SR Welfare Trust`)}`}
                                                            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
                                                        >
                                                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                                                            Email
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {/* Legacy Scholarship Data Archive Toggle */}
                                <div className="mt-10 pt-6 border-t border-slate-800">
                                    <button
                                        onClick={() => setShowScholarshipArchive(!showScholarshipArchive)}
                                        className="flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 font-semibold transition-colors"
                                    >
                                        <Archive className="w-4 h-4" />
                                        <span>
                                            {showScholarshipArchive ? "Hide" : "View"} Stored Scholarship Records ({students.length} Applications, {leads.length} Leads)
                                        </span>
                                    </button>

                                    {showScholarshipArchive && (
                                        <div className="mt-4 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                                            <p className="text-xs text-slate-400">
                                                * Past scholarship records preserved safely in database without deletion.
                                            </p>
                                            <div className="space-y-2">
                                                {students.map((st) => (
                                                    <div key={st._id} className="p-3 bg-slate-950 rounded-lg border border-slate-800 text-xs flex items-center justify-between">
                                                        <div>
                                                            <p className="text-white font-medium">{st.name} ({st.studentClass} - {st.board})</p>
                                                            <p className="text-slate-500">{st.phone} · {st.city}, {st.state}</p>
                                                        </div>
                                                        <span className="text-slate-600 text-[10px]">{new Date(st.createdAt).toLocaleDateString("en-IN")}</span>
                                                    </div>
                                                ))}
                                                {students.length === 0 && (
                                                    <p className="text-xs text-slate-600">No scholarship records in DB.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Users Tab */}
                        {activeTab === "users" && (
                            <div>
                                <div className="relative mb-4">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input type="text" placeholder="Search users by name, email or phone..."
                                        value={search} onChange={(e) => setSearch(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-sm" />
                                </div>
                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                                    <div className="hidden sm:grid grid-cols-[1fr_1fr_120px_120px_100px] gap-4 px-5 py-3 border-b border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        <span>Name</span><span>Email</span><span>Phone</span><span>Location</span><span>Action</span>
                                    </div>
                                    {filteredUsers.length === 0 && (
                                        <div className="text-center py-12">
                                            <Users className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                                            <p className="text-slate-600 text-sm">No users found</p>
                                        </div>
                                    )}
                                    {filteredUsers.map((user, i) => (
                                        <div key={user._id} className={`flex flex-col sm:grid sm:grid-cols-[1fr_1fr_120px_120px_100px] gap-4 px-5 py-4 items-center ${i !== 0 ? "border-t border-slate-800/60" : ""} hover:bg-slate-800/40 transition-colors`}>
                                            <div className="flex items-center gap-3 w-full">
                                                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 font-bold text-sm flex-shrink-0">
                                                    {user.name.charAt(0)}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-white text-sm font-medium truncate">{user.name}</p>
                                                    <p className="text-slate-500 text-xs">{user.gender}, {user.age}y</p>
                                                </div>
                                            </div>
                                            <p className="text-slate-400 text-sm truncate w-full">{user.email}</p>
                                            <p className="text-slate-400 text-sm">{user.phone}</p>
                                            <p className="text-slate-400 text-sm truncate">{user.city}, {user.state}</p>
                                            <div>
                                                <button onClick={() => openAssignModal(user)}
                                                    className="w-full sm:w-auto px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 hover:text-indigo-300 border border-indigo-500/30 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5">
                                                    <CreditCard className="w-3.5 h-3.5" /> Assign
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Cards Tab */}
                        {activeTab === "cards" && (
                            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                                <div className="hidden sm:grid grid-cols-[140px_1fr_120px_100px_100px] gap-4 px-5 py-3 border-b border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    <span>Card Number</span><span>Holder</span><span>Hospital</span><span>Discount</span><span>Status</span>
                                </div>
                                {cards.length === 0 && (
                                    <div className="text-center py-12">
                                        <CreditCard className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                                        <p className="text-slate-600 text-sm">No cards issued yet</p>
                                    </div>
                                )}
                                {cards.map((c, i) => {
                                    const holderName = typeof c.userId === "object" && c.userId ? c.userId.name : "Unknown User";
                                    const isExpired = new Date(c.validUntil) < new Date();
                                    return (
                                        <div key={c._id} className={`flex flex-col sm:grid sm:grid-cols-[140px_1fr_120px_100px_100px] gap-4 px-5 py-4 items-center ${i !== 0 ? "border-t border-slate-800/60" : ""} hover:bg-slate-800/40 transition-colors`}>
                                            <span className="font-mono text-sm text-indigo-400 font-semibold">{c.cardNumber}</span>
                                            <p className="text-white text-sm font-medium">{holderName}</p>
                                            <p className="text-slate-400 text-sm truncate">{c.hospitalName}</p>
                                            <span className="text-emerald-400 text-sm font-semibold">{c.discountPercent}% OFF</span>
                                            <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${c.isActive && !isExpired ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                                                {c.isActive && !isExpired ? "Active" : "Expired"}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </main>
                </div>
            </div>

            {/* Assign Card Modal */}
            {showModal && selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm">
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h2 className="text-white font-bold">Assign Discount Card</h2>
                                <p className="text-slate-400 text-sm mt-0.5">For: <span className="text-indigo-400 font-medium">{selectedUser.name}</span></p>
                            </div>
                            <button onClick={() => setShowModal(false)}
                                className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all">
                                <XCircle className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={handleAssignCard} className="space-y-4">
                            <div>
                                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Hospital Name</label>
                                <input type="text" placeholder="e.g. City Care Hospital" required
                                    value={cardForm.hospitalName}
                                    onChange={(e) => setCardForm({ ...cardForm, hospitalName: e.target.value })}
                                    className={inputCls} />
                            </div>
                            <div>
                                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Discount Percent (%)</label>
                                <input type="number" placeholder="e.g. 20" min={1} max={100} required
                                    value={cardForm.discountPercent}
                                    onChange={(e) => setCardForm({ ...cardForm, discountPercent: e.target.value })}
                                    className={inputCls} />
                            </div>
                            <div>
                                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Valid Until</label>
                                <input type="date" required
                                    value={cardForm.validUntil}
                                    onChange={(e) => setCardForm({ ...cardForm, validUntil: e.target.value })}
                                    className={inputCls + " [color-scheme:dark]"} />
                            </div>

                            {assignMsg && (
                                <div className={`flex items-center gap-2 rounded-lg px-4 py-3 text-sm ${assignMsg.startsWith("✓")
                                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                                    : "bg-red-500/10 border border-red-500/20 text-red-400"}`}>
                                    {assignMsg.startsWith("✓") ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                                    {assignMsg}
                                </div>
                            )}

                            <button type="submit" disabled={assigning}
                                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-60 flex items-center justify-center gap-2 text-sm">
                                {assigning ? <><Loader2 className="w-4 h-4 animate-spin" /> Assigning...</> : <><CreditCard className="w-4 h-4" /> Assign Card</>}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
