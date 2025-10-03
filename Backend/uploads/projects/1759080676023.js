const mongoose = require("mongoose"); 
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const User = require("../models/User");


const ALL_TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00"];

// ✅ Doctor appointments
exports.getDoctorAppointments = async (req, res) => {
  try {
    if (req.user.role !== "doctor") {
      return res.status(403).json({ message: "Only doctors can access this" });
    }

    const appointments = await Appointment.find({
      doctorId: req.user._id,
    }).populate("userId", "name email");

    // Map to return only needed fields + _id
    const data = appointments.map((appt) => ({
      _id: appt._id, // <-- Add this
      patientName: appt.userId?.name || "N/A",
      patientEmail: appt.userId?.email || "N/A",
      date: appt.date,
      time: appt.time,
      status: appt.status,
    }));

    res.json(data);
  } catch (err) {
    console.error("Error fetching doctor appointments:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ✅ Admin: get all appointments
exports.getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("doctorId", "name email speciality role")
      .populate("userId", "name email")
      .sort({ date: 1 });

    const data = appointments.map((appt) => ({
      ...appt._doc,
      doctorName: appt.doctorId?.name || "N/A",
      userName: appt.userId?.name || "N/A",
    }));

    res.json(data);
  } catch (err) {
    console.error("Error fetching all appointments:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Patient: create appointment - FIXED FOR TWO COLLECTIONS
exports.bookSlot = async (req, res) => {
  try {
    const { doctorId, date, time } = req.body;

    console.log("=== DEBUG: bookSlot ===");
    console.log("Request body:", req.body);
    console.log("Patient user:", {
      id: req.user._id,
      email: req.user.email,
      role: req.user.role
    });

    if (!doctorId || !date || !time) {
      return res.status(400).json({ message: "doctorId, date and time required" });
    }

    let validDoctor = null;
    let actualDoctorId = null;

    // First, try to find in Doctor collection
    const doctorFromDoctors = await Doctor.findById(doctorId);
    console.log("Doctor from doctors collection:", doctorFromDoctors);
    
    if (doctorFromDoctors) {
      validDoctor = doctorFromDoctors;
      actualDoctorId = doctorId; // Use the doctor collection ID
    } else {
      // If not found in Doctor collection, try User collection
      const doctorFromUsers = await User.findOne({ _id: doctorId, role: "doctor" });
      console.log("Doctor from users collection:", doctorFromUsers);
      
      if (doctorFromUsers) {
        validDoctor = doctorFromUsers;
        actualDoctorId = doctorId; // Use the user collection ID
      }
    }

    if (!validDoctor) {
      console.log("No valid doctor found");
      return res.status(400).json({ message: "Invalid doctor ID or user is not a doctor" });
    }

    console.log("Valid doctor found:", validDoctor);
    console.log("Using doctorId:", actualDoctorId);

    const existing = await Appointment.findOne({
      doctorId: actualDoctorId,
      date,
      time,
      status: { $ne: "cancelled" },
    });
    if (existing) return res.status(400).json({ message: "Slot already booked" });

    const appointment = new Appointment({
      userId: req.user._id,
      doctorId: actualDoctorId,
      date,
      time,
    });

    await appointment.save();
    console.log("Saved appointment:", appointment);
    
    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate("userId", "name email")
      .populate("doctorId", "name email speciality role");
    
    res.status(201).json(populatedAppointment);
  } catch (err) {
    console.error("Error booking appointment:", err);
    res.status(500).json({ message: "Booking failed. Try again." });
  }
};

// ✅ Available slots - FIXED FOR TWO COLLECTIONS
exports.getAvailableSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.query;
    if (!doctorId || !date) return res.status(400).json({ message: "doctorId and date required" });

    let validDoctor = null;

    // Try both collections
    const doctorFromDoctors = await Doctor.findById(doctorId);
    const doctorFromUsers = await User.findOne({ _id: doctorId, role: "doctor" });
    
    validDoctor = doctorFromDoctors || doctorFromUsers;

    if (!validDoctor) {
      return res.status(400).json({ message: "Invalid doctor ID" });
    }

    const booked = await Appointment.find({ doctorId, date, status: { $ne: "cancelled" } });
    const bookedTimes = booked.map((b) => b.time);

    const remaining = ALL_TIME_SLOTS.filter((t) => !bookedTimes.includes(t));
    res.json({ date, slots: remaining, doctorName: validDoctor.name });
  } catch (err) {
    console.error("Error fetching available slots:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Patient: get his own appointments
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user._id })
      .populate("doctorId", "name email speciality role");

    res.json(appointments);
  } catch (err) {
    console.error("Error fetching my appointments:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Cancel appointment
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (
      req.user._id.toString() !== appointment.userId.toString() && 
      req.user._id.toString() !== appointment.doctorId.toString() && 
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized to cancel this appointment" });
    }

    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Appointment deleted successfully" });
  } catch (err) {
    console.error("Cancel error:", err);
    res.status(500).json({ message: "Server error" });
  }
};