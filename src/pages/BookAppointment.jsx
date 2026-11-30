import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";


export default function BookAppointment() {

    const location = useLocation();
    const navigate = useNavigate();


    const doctor = location.state?.doctor;

    // CHANGED: "user" → "loggedUser"
    const storedUser =
        localStorage.getItem("loggedUser");

    const loggedUser =
        storedUser
            ? JSON.parse(storedUser)
            : null;


    const [patientId, setPatientId] = useState(null);

    const [appointmentDate, setAppointmentDate] = useState("");
    const [appointmentTime, setAppointmentTime] = useState("");
    const [reason, setReason] = useState("");

    const [availability, setAvailability] = useState(null);
    const [loadingAvailability, setLoadingAvailability] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [booking, setBooking] = useState(false);


    useEffect(() => {

        if (!doctor) {

            navigate("/doctors");

            return;
        }


        if (!loggedUser || loggedUser.role !== "PATIENT") {

            navigate("/login");

            return;
        }


        loadPatient();

    }, []);


    async function loadPatient() {

        try {

            const response = await axios.get(
                "http://localhost:8080/patients"
            );


            const patient =
                response.data.find(
                    function (item) {

                        return (
                            item.user?.id ===
                            loggedUser.userId
                        );

                    }
                );


            if (!patient) {

                setError(
                    "Patient profile not found"
                );

                return;
            }


            setPatientId(patient.id);

        } catch (error) {

            console.log(
                "Patient loading error:",
                error
            );


            setError(
                "Failed to load patient profile"
            );
        }
    }


    useEffect(() => {

        if (!appointmentDate || !doctor) {

            setAvailability(null);

            return;
        }


        loadAvailability();

    }, [appointmentDate]);


    async function loadAvailability() {

        try {

            setLoadingAvailability(true);

            setError("");

            setAvailability(null);

            setAppointmentTime("");


            const response = await axios.get(
                `http://localhost:8080/availability/doctor/${doctor.id}/date/${appointmentDate}`
            );


            setAvailability(
                response.data
            );

        } catch (error) {

            console.log(
                "Availability error:",
                error
            );


            setError(
                error.response?.data?.message ||
                "No availability found for this date"
            );

        } finally {

            setLoadingAvailability(false);
        }
    }


    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setMessage("");


        if (!patientId) {

            setError(
                "Patient profile not found"
            );

            return;
        }


        if (
            !appointmentDate ||
            !appointmentTime ||
            !reason
        ) {

            setError(
                "Please fill all appointment details"
            );

            return;
        }


        try {

            setBooking(true);


            const appointmentData = {

                appointmentDate:
                    appointmentDate,

                appointmentTime:
                    appointmentTime,

                reason:
                    reason,

                patient: {
                    id: patientId
                },

                doctor: {
                    id: doctor.id
                }
            };


            await axios.post(
                "http://localhost:8080/appointments",
                appointmentData
            );


            setMessage(
                "Appointment booked successfully!"
            );


            setAppointmentDate("");
            setAppointmentTime("");
            setReason("");
            setAvailability(null);


            setTimeout(() => {

                navigate("/my-appointments");

            }, 1500);


        } catch (error) {

            console.log(
                "Booking error:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to book appointment"
            );

        } finally {

            setBooking(false);
        }
    }


    if (!doctor) {

        return null;
    }


    return (

        <div className="booking-page">


            <div className="page-header">

                <h1>
                    Book Appointment
                </h1>

                <p>
                    Schedule an appointment with your selected doctor.
                </p>

            </div>


            <div className="booking-container">


                <div className="booking-doctor-card">

                    <div className="doctor-icon">
                        👨‍⚕️
                    </div>


                    <h2>
                        {doctor.user?.name || "Doctor"}
                    </h2>


                    <p className="doctor-specialization">
                        {doctor.specialization}
                    </p>


                    <p>
                        <strong>
                            Qualification:
                        </strong>{" "}
                        {doctor.qualification}
                    </p>


                    <p>
                        <strong>
                            Experience:
                        </strong>{" "}
                        {doctor.experience} years
                    </p>


                    <p>
                        <strong>
                            Location:
                        </strong>{" "}
                        {doctor.location}
                    </p>


                    <p>
                        <strong>
                            Consultation Fee:
                        </strong>{" "}
                        ₹{doctor.consultationFee}
                    </p>

                </div>


                <div className="booking-form-card">

                    <h2>
                        Appointment Details
                    </h2>


                    {error && (

                        <div className="error-message">

                            {error}

                        </div>

                    )}


                    {message && (

                        <div className="success-message">

                            {message}

                        </div>

                    )}


                    <form onSubmit={handleSubmit}>


                        <div className="form-group">

                            <label>
                                Appointment Date
                            </label>


                            <input
                                type="date"
                                value={appointmentDate}
                                onChange={(event) =>
                                    setAppointmentDate(
                                        event.target.value
                                    )
                                }
                            />

                        </div>


                        {loadingAvailability && (

                            <div className="availability-message">

                                Checking doctor availability...

                            </div>

                        )}


                        {availability && (

                            <div className="availability-card">

                                <h3>
                                    Doctor Available
                                </h3>


                                <p>
                                    <strong>
                                        Date:
                                    </strong>{" "}
                                    {availability.availableDate}
                                </p>


                                <p>
                                    <strong>
                                        Available Time:
                                    </strong>{" "}
                                    {availability.startTime} -{" "}
                                    {availability.endTime}
                                </p>

                            </div>

                        )}


                        <div className="form-group">

                            <label>
                                Appointment Time
                            </label>


                            <input
                                type="time"
                                value={appointmentTime}
                                onChange={(event) =>
                                    setAppointmentTime(
                                        event.target.value
                                    )
                                }
                                disabled={!availability}
                            />


                            {!availability &&
                                appointmentDate &&
                                !loadingAvailability && (

                                    <small className="field-help">

                                        Select a date with available doctor time.

                                    </small>

                                )}

                        </div>


                        <div className="form-group">

                            <label>
                                Reason for Visit
                            </label>


                            <textarea
                                value={reason}
                                onChange={(event) =>
                                    setReason(
                                        event.target.value
                                    )
                                }
                                placeholder="Enter your symptoms or reason for consultation"
                                rows="4"
                            />

                        </div>


                        <div className="booking-buttons">

                            <button
                                type="button"
                                className="secondary-btn"
                                onClick={() =>
                                    navigate("/doctors")
                                }
                            >
                                Back to Doctors
                            </button>


                            <button
                                type="submit"
                                className="primary-btn"
                                disabled={
                                    booking ||
                                    !availability ||
                                    !patientId
                                }
                            >
                                {booking
                                    ? "Booking..."
                                    : "Confirm Appointment"}
                            </button>

                        </div>


                    </form>

                </div>

            </div>

        </div>
    );
}