import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ICourseEnquiry extends Document {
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
    createdAt: Date;
    updatedAt: Date;
}

const CourseEnquirySchema = new Schema<ICourseEnquiry>(
    {
        name: { type: String, required: true, trim: true },
        phone: { type: String, required: true, trim: true },
        email: { type: String, trim: true, lowercase: true },
        city: { type: String, required: true, trim: true },
        course: { type: String, required: true, trim: true },
        category: { type: String, trim: true },
        qualification: { type: String, trim: true },
        paramedicalField: { type: String, trim: true },
        scienceBackground: { type: String, trim: true },
        preferredBatch: { type: String, trim: true, default: "Flexible" },
        message: { type: String, trim: true },
        status: {
            type: String,
            enum: ["pending", "contacted", "enrolled", "cancelled"],
            default: "pending",
        },
        notes: { type: String, trim: true, default: "" },
    },
    { timestamps: true }
);

const CourseEnquiry =
    models.CourseEnquiry ||
    model<ICourseEnquiry>("CourseEnquiry", CourseEnquirySchema);

export default CourseEnquiry;
