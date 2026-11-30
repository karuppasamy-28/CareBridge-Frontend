import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function MyAppointments() {

    const navigate = useNavigate();

    const [loggedUser, setLoggedUser] = useState(null);

    const [appointments, setAppointments] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    useEffect(() => {

        // Get logged-in user from localStorage
        const storedUser = localStorage.getItem("loggedUser");

        console.log("Stored user:", storedUser);


        // If user data does not exist
        if (!storedUser) {

            console.log("No user found in localStorage");

            navigate("/login");

            return;
        }


        try {

            // Convert JSON string into JavaScript object
            const user = JSON.parse(storedUser);

            console.log("Logged user:", user);


            // Check patient role
            if (user.role !== "PATIENT") {

                console.log(
                    "Invalid role:",
                    user.role
                );

                navigate("/login");

                return;
            }


            // Store logged-in user
            setLoggedUser(user);


            // Load appointments
            loadAppointments(user);

        } catch (error) {

            console.log(
                "User data parsing error:",
                error
            );

            localStorage.removeItem("loggedUser");

            navigate("/login");
        }


    }, [navigate]);


    async function loadAppointments(user) {

        try {

            setLoading(true);

            setError("");


            // Get all patients
            const patientResponse = await axios.get(
                "http://localhost:8080/patients"
            );


            console.log(
                "All patients:",
                patientResponse.data
            );


            // Find patient profile of logged-in user
            const patient =
                patientResponse.data.find(
                    function (item) {

                        return (
                            item.user?.id ===
                            user.userId
                        );

                    }
                );


            console.log(
                "Logged-in patient:",
                patient
            );


            if (!patient) {

                setError(
                    "Patient profile not found"
                );

                return;
            }


            // Get all appointments
            const appointmentResponse =
                await axios.get(
                    "http://localhost:8080/appointments"
                );


            console.log(
                "All appointments:",
                appointmentResponse.data
            );


            // Filter appointments belonging to this patient
            const patientAppointments =
                appointmentResponse.data.filter(
                    function (appointment) {

                        return (
                            appointment.patient?.id ===
                            patient.id
                        );

                    }
                );


            console.log(
                "Patient appointments:",
                patientAppointments
            );


            setAppointments(
                patientAppointments
            );


        } catch (error) {

            console.log(
                "Appointment loading error:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to load appointments"
            );

        } finally {

            setLoading(false);
        }
    }


    async function handleCancel(appointmentId) {

        const confirmCancel =
            window.confirm(
                "Are you sure you want to cancel this appointment?"
            );


        if (!confirmCancel) {

            return;
        }


        try {

            await axios.put(
                `http://localhost:8080/appointments/${appointmentId}/cancel`
            );


            alert(
                "Appointment cancelled successfully"
            );


            // Reload appointments
            if (loggedUser) {

                loadAppointments(loggedUser);

            }


        } catch (error) {

            console.log(
                "Cancellation error:",
                error
            );


            alert(
                error.response?.data?.message ||
                "Failed to cancel appointment"
            );
        }
    }


    function getStatusClass(status) {

        if (status === "BOOKED") {

            return "status-booked";
        }


        if (status === "COMPLETED") {

            return "status-completed";
        }


        if (status === "CANCELLED") {

            return "status-cancelled";
        }


        return "";
    }


    if (loading) {

        return (

            <div className="loading-container">

                <h2>
                    Loading appointments...
                </h2>

            </div>
        );
    }


    return (

        <div className="appointments-page">


            {/* PAGE HEADER */}

            <div className="page-header">

                <div>

                    <h1>
                        My Appointments
                    </h1>

                    <p>
                        View and manage your healthcare
                        appointments.
                    </p>

                </div>


                <button
                    className="secondary-btn"
                    onClick={() =>
                        navigate("/patient-dashboard")
                    }
                >
                    Back to Dashboard
                </button>

            </div>


            {/* ERROR */}

            {error && (

                <div className="error-message">

                    {error}

                </div>

            )}


            {/* NO APPOINTMENTS */}

            {appointments.length === 0 ? (

                <div className="empty-state">

                    <div className="empty-icon">
                        📅
                    </div>


                    <h2>
                        No Appointments Yet
                    </h2>


                    <p>
                        You haven't booked any
                        appointments yet.
                    </p>


                    <button
                        className="primary-btn"
                        onClick={() =>
                            navigate("/doctors")
                        }
                    >
                        Find a Doctor
                    </button>

                </div>

            ) : (


                /* APPOINTMENTS */

                <div className="appointments-list">

                    {appointments.map(
                        function (appointment) {

                            return (

                                <div
                                    className="appointment-card"
                                    key={appointment.id}
                                >


                                    {/* APPOINTMENT HEADER */}

                                    <div className="appointment-header">

                                        <div>

                                            <h2>
                                                {
                                                    appointment
                                                        .doctor
                                                        ?.user
                                                        ?.name
                                                ||
                                                    "Doctor"
                                                }
                                            </h2>


                                            <p>
                                                {
                                                    appointment
                                                        .doctor
                                                        ?.specialization
                                                }
                                            </p>

                                        </div>


                                        <span
                                            className={`status-badge ${getStatusClass(
                                                appointment.status
                                            )}`}
                                        >
                                            {
                                                appointment.status
                                            }
                                        </span>

                                    </div>


                                    {/* DETAILS */}

                                    <div className="appointment-details">

                                        <p>

                                            <strong>
                                                Date:
                                            </strong>{" "}

                                            {
                                                appointment
                                                    .appointmentDate
                                            }

                                        </p>


                                        <p>

                                            <strong>
                                                Time:
                                            </strong>{" "}

                                            {
                                                appointment
                                                    .appointmentTime
                                            }

                                        </p>


                                        <p>

                                            <strong>
                                                Reason:
                                            </strong>{" "}

                                            {
                                                appointment
                                                    .reason
                                            }

                                        </p>


                                        <p>

                                            <strong>
                                                Location:
                                            </strong>{" "}

                                            {
                                                appointment
                                                    .doctor
                                                    ?.location
                                            }

                                        </p>


                                        <p>

                                            <strong>
                                                Consultation Fee:
                                            </strong>{" "}

                                            ₹
                                            {
                                                appointment
                                                    .doctor
                                                    ?.consultationFee
                                            }

                                        </p>

                                    </div>


                                    {/* CANCEL BUTTON */}

                                    {appointment.status ===
                                        "BOOKED" && (

                                        <button
                                            className="cancel-btn"
                                            onClick={() =>
                                                handleCancel(
                                                    appointment.id
                                                )
                                            }
                                        >
                                            Cancel Appointment
                                        </button>

                                    )}

                                </div>

                            );

                        }
                    )}

                </div>

            )}

        </div>
    );
}