import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import CourseEnquiry from "@/lib/models/CourseEnquiry";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const {
            name,
            phone,
            email,
            city,
            course,
            category,
            qualification,
            paramedicalField,
            scienceBackground,
            preferredBatch,
            message,
        } = body;

        // Validation
        if (!name || !phone || !city || !course) {
            return NextResponse.json(
                { error: "Name, phone number, city, and course selection are required." },
                { status: 400 }
            );
        }

        const cleanPhone = phone.replace(/\D/g, "");
        if (cleanPhone.length < 10) {
            return NextResponse.json(
                { error: "Please provide a valid 10-digit phone number." },
                { status: 400 }
            );
        }

        await connectDB();

        const enquiry = await CourseEnquiry.create({
            name: name.trim(),
            phone: phone.trim(),
            email: email ? email.trim() : undefined,
            city: city.trim(),
            course: course.trim(),
            category: category ? category.trim() : undefined,
            qualification: qualification ? qualification.trim() : undefined,
            paramedicalField: paramedicalField ? paramedicalField.trim() : undefined,
            scienceBackground: scienceBackground ? scienceBackground.trim() : undefined,
            preferredBatch: preferredBatch ? preferredBatch.trim() : "Flexible",
            message: message ? message.trim() : undefined,
            status: "pending",
        });

        return NextResponse.json(
            {
                success: true,
                message: "Thank you! Your course enquiry has been received. Our counselor will contact you shortly.",
                enquiryId: enquiry._id,
            },
            { status: 201 }
        );
    } catch (err: unknown) {
        console.error("[COURSE ENQUIRY POST ERROR]", err);
        return NextResponse.json(
            { error: "An unexpected error occurred. Please try again or reach us directly on WhatsApp." },
            { status: 500 }
        );
    }
}
