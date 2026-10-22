import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import CourseEnquiry from "@/lib/models/CourseEnquiry";

export async function GET() {
    try {
        const payload = await getCurrentUser();
        if (!payload || payload.role !== "admin") {
            return NextResponse.json({ error: "Forbidden: Admins only" }, { status: 403 });
        }

        await connectDB();
        const enquiries = await CourseEnquiry.find({}).sort({ createdAt: -1 });

        return NextResponse.json({ enquiries });
    } catch (err) {
        console.error("[ADMIN COURSE ENQUIRIES GET ERROR]", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const payload = await getCurrentUser();
        if (!payload || payload.role !== "admin") {
            return NextResponse.json({ error: "Forbidden: Admins only" }, { status: 403 });
        }

        const body = await req.json();
        const { id, status, notes } = body;

        if (!id) {
            return NextResponse.json({ error: "Enquiry ID is required" }, { status: 400 });
        }

        await connectDB();
        const updateData: Record<string, unknown> = {};
        if (status) updateData.status = status;
        if (typeof notes === "string") updateData.notes = notes;

        const updated = await CourseEnquiry.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true }
        );

        if (!updated) {
            return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, enquiry: updated });
    } catch (err) {
        console.error("[ADMIN COURSE ENQUIRIES PATCH ERROR]", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const payload = await getCurrentUser();
        if (!payload || payload.role !== "admin") {
            return NextResponse.json({ error: "Forbidden: Admins only" }, { status: 403 });
        }

        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json({ error: "Enquiry ID is required" }, { status: 400 });
        }

        await connectDB();
        const deleted = await CourseEnquiry.findByIdAndDelete(id);

        if (!deleted) {
            return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
        }

        return NextResponse.json({ success: true, message: "Enquiry deleted" });
    } catch (err) {
        console.error("[ADMIN COURSE ENQUIRIES DELETE ERROR]", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
