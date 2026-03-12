import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

import { Patient } from "../models/patient.model.js";

export const registerPatient = asyncHandler(async (req, res) => {
    const { fullName, email, phoneNumber, age, gender, disease, doctorAssigned, roomNumber, patientType, status } = req.body;

    if (!fullName || !email || !phoneNumber || !age || !gender || !disease || !doctorAssigned) {
        throw new ApiError(400, "All required fields must be provided");
    }

    const existedPatient = await Patient.findOne({ email });
    if (existedPatient) {
        throw new ApiError(409, "Patient with email already exists");
    }

    const patient = await Patient.create({
        fullName,
        email,
        phoneNumber,
        age,
        gender,
        disease,
        doctorAssigned,
        roomNumber,
        patientType,
        status
    });

    const createdPatient = await Patient.findById(patient._id);
    if (!createdPatient) {
        throw new ApiError(500, "Something went wrong while registering the patient");
    }

    return res.status(201).json(
        new ApiResponse(201, createdPatient, "Patient registered successfully")
    );
});

export const getAllPatients = asyncHandler(async (req, res) => {
    const patients = await Patient.find({});
    return res.status(200).json(
        new ApiResponse(200, patients, "Patients retrieved successfully")
    );
});

export const getPatientById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const patient = await Patient.findById(id);

    if (!patient) {
        throw new ApiError(404, "Patient not found");
    }

    return res.status(200).json(
        new ApiResponse(200, patient, "Patient retrieved successfully")
    );
});

export const updatePatient = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    const patient = await Patient.findByIdAndUpdate(
        id,
        { $set: updates },
        { new: true, runValidators: true }
    );

    if (!patient) {
        throw new ApiError(404, "Patient not found");
    }

    return res.status(200).json(
        new ApiResponse(200, patient, "Patient updated successfully")
    );
});

export const deletePatient = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const patient = await Patient.findByIdAndDelete(id);

    if (!patient) {
        throw new ApiError(404, "Patient not found");
    }

    return res.status(200).json(
        new ApiResponse(200, { deletedPatient: patient }, "Patient deleted successfully")
    );
});

export const searchPatients = asyncHandler(async (req, res) => {
    const { name } = req.query;

    if (!name) {
        throw new ApiError(400, "Search query 'name' is required");
    }

    const patients = await Patient.find({
        $or: [
            { fullName: { $regex: name, $options: "i" } },
            { disease: { $regex: name, $options: "i" } }
        ]
    });

    return res.status(200).json(
        new ApiResponse(200, patients, "Search results retrieved successfully")
    );
});
