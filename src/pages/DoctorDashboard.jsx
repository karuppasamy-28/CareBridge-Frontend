import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function DoctorDashboard() {

    const navigate = useNavigate();

    const loggedUser =
        JSON.parse(localStorage.getItem("loggedUser"));

    const [doctor, setDoctor] = useState(null);
    const [appointments, setAppointments] = useState([]);

    const [availability, setAvailability] = useState({
        availableDate: "",
        startTime: "",
        endTime: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");


    // ==========================================
    // LOAD DOCTOR
    // ==========================================

    useEffect(() => {

        if (!loggedUser || loggedUser.role !== "DOCTOR") {
            navigate("/login");
            return;
        }

        loadDoctor();

    }, []);


    // ==========================================
    // FIND LOGGED-IN DOCTOR
    // ==========================================

    async function loadDoctor() {

        try {

            const response =
                await axios.get(
                    "http://localhost:8080/doctors"
                );

            const doctors = response.data;

            const currentDoctor =
                doctors.find(
                    doctor =>
                        doctor.user?.id ===
                        loggedUser.userId
                );

            if (!currentDoctor) {
                setError("Doctor profile not found");
                return;
            }

            setDoctor(currentDoctor);

            loadAppointments(
                currentDoctor.id
            );

        } catch (error) {

            console.log(error);

            setError(
                "Unable to load doctor details"
            );
        }
    }


    // ==========================================
    // LOAD APPOINTMENTS
    // ==========================================

    async function loadAppointments(doctorId) {

        try {

            const response =
                await axios.get(
                    "http://localhost:8080/appointments"
                );

            const doctorAppointments =
                response.data.filter(
                    appointment =>
                        appointment.doctor?.id ===
                        doctorId
                );

            setAppointments(
                doctorAppointments
            );

        } catch (error) {

            console.log(error);

        }
    }


    // ==========================================
    // AVAILABILITY INPUT
    // ==========================================

    function handleAvailabilityChange(event) {

        const { name, value } =
            event.target;

        setAvailability({
            ...availability,
            [name]: value
        });
    }


    // ==========================================
    // SAVE AVAILABILITY
    // ==========================================

    async function handleSaveAvailability(event) {

        event.preventDefault();

        setMessage("");
        setError("");


        if (
            !availability.availableDate ||
            !availability.startTime ||
            !availability.endTime
        ) {

            setError(
                "Please fill all availability fields"
            );

            return;
        }


        try {

            await axios.post(
                "http://localhost:8080/availability",
                {
                    availableDate:
                        availability.availableDate,

                    startTime:
                        availability.startTime,

                    endTime:
                        availability.endTime,

                    doctor: {
                        id: doctor.id
                    }
                }
            );


            setMessage(
                "Availability added successfully"
            );


            setAvailability({
                availableDate: "",
                startTime: "",
                endTime: ""
            });


        } catch (error) {

            console.log(error);

            setError(
                error.response?.data?.message ||
                "Failed to save availability"
            );
        }
    }


    // ==========================================
    // OPEN CONSULTATION
    // ==========================================

    function openConsultation(appointment) {

        navigate(
            "/consultation",
            {
                state: {
                    appointment: appointment
                }
            }
        );
    }


    // ==========================================
    // LOGOUT
    // ==========================================

    function logout() {

        localStorage.removeItem(
            "loggedUser"
        );

        navigate("/login");
    }


    return (

        <div className="doctor-dashboard">

            {/* ================= HEADER ================= */}

            <header className="dashboard-header">

                <h1>CareBridge</h1>

                <div>

                    <span>
                        {doctor?.user?.name}
                    </span>

                    <button
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </header>


            {/* ================= MAIN ================= */}

            <main className="dashboard-container">

                <h2>
                    Welcome, {doctor?.user?.name}
                </h2>

                <p>
                    Manage your availability and appointments.
                </p>


                {/* ================= MESSAGES ================= */}

                {message && (
                    <div className="success-message">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}


                {/* ================= AVAILABILITY ================= */}

                <section className="dashboard-section">

                    <h2>
                        Manage Availability
                    </h2>

                    <form
                        onSubmit={
                            handleSaveAvailability
                        }
                    >

                        <div className="form-group">

                            <label>
                                Available Date
                            </label>

                            <input
                                type="date"
                                name="availableDate"
                                value={
                                    availability.availableDate
                                }
                                onChange={
                                    handleAvailabilityChange
                                }
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Start Time
                            </label>

                            <input
                                type="time"
                                name="startTime"
                                value={
                                    availability.startTime
                                }
                                onChange={
                                    handleAvailabilityChange
                                }
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                End Time
                            </label>

                            <input
                                type="time"
                                name="endTime"
                                value={
                                    availability.endTime
                                }
                                onChange={
                                    handleAvailabilityChange
                                }
                            />

                        </div>


                        <button
                            type="submit"
                            className="primary-btn"
                        >
                            Save Availability
                        </button>

                    </form>

                </section>


                {/* ================= APPOINTMENTS ================= */}

                <section className="dashboard-section">

                    <h2>
                        My Appointments
                    </h2>


                    {appointments.length === 0 ? (

                        <p>
                            No appointments found.
                        </p>

                    ) : (

                        <div className="appointment-list">

                            {appointments.map(
                                appointment => (

                                    <div
                                        className="appointment-card"
                                        key={
                                            appointment.id
                                        }
                                    >

                                        <h3>
                                            Patient:{" "}
                                            {
                                                appointment
                                                    .patient
                                                    ?.user
                                                    ?.name
                                            }
                                        </h3>

                                        <p>
                                            Date:{" "}
                                            {
                                                appointment
                                                    .appointmentDate
                                            }
                                        </p>

                                        <p>
                                            Time:{" "}
                                            {
                                                appointment
                                                    .appointmentTime
                                            }
                                        </p>

                                        <p>
                                            Reason:{" "}
                                            {
                                                appointment.reason
                                            }
                                        </p>

                                        <p>
                                            Status:{" "}
                                            {
                                                appointment.status
                                            }
                                        </p>


                                        {appointment.status ===
                                            "BOOKED" && (

                                            <button
                                                onClick={() =>
                                                    openConsultation(
                                                        appointment
                                                    )
                                                }
                                            >
                                                Start Consultation
                                            </button>

                                        )}

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
}