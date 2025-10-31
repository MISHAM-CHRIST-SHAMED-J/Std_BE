import mongoose from "mongoose";

const empScheme = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    salary: { type: Number, required: true },
    role: { type: String, required: true, trim: true },
    status: { type: Boolean, default: true },
    created_by: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
    updated_by: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
},
    { timestamps: true }
);


const Employee = mongoose.model("employee", empScheme);

export { Employee };