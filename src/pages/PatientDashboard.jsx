import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function PatientDashboard() {

    const navigate = useNavigate();


    const [user, setUser] = useState(null);

    const [appointments, setAppointments] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    useEffect(() => {

        const storedUser =
            localStorage.getItem("loggedUser");


        if (!storedUser) {

            navigate("/login");

            return;
        }


        const loggedUser =
            JSON.parse(storedUser);


        if (loggedUser.role !== "PATIENT") {

            navigate("/login");

            return;
        }


        setUser(loggedUser);


        // First get all patients
        axios
            .get("http://localhost:8080/patients")

            .then((patientResponse) => {

                console.log(
                    "All patients:",
                    patientResponse.data
                );


                // Find the patient profile
                // belonging to the logged-in user
                const patient =
                    patientResponse.data.find(
                        (item) => {

                            return (
                                item.user?.id ===
                                loggedUser.userId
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

                    setAppointments([]);

                    return;
                }


                // Now get all appointments
                return axios
                    .get(
                        "http://localhost:8080/appointments"
                    )

                    .then((appointmentResponse) => {

                        console.log(
                            "All appointments:",
                            appointmentResponse.data
                        );


                        // Filter appointments using
                        // Patient ID
                        const patientAppointments =
                            appointmentResponse.data.filter(
                                (appointment) => {

                                    return (
                                        appointment
                                            .patient
                                            ?.id ===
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

                    });

            })

            .catch((error) => {

                console.log(
                    "Failed to load appointments:",
                    error
                );


                setError(
                    error.response?.data?.message ||
                    "Unable to load your appointments"
                );

            })

            .finally(() => {

                setLoading(false);

            });

    }, [navigate]);


    function handleLogout() {

        localStorage.removeItem("loggedUser");

        navigate("/login");
    }


    function handleFindDoctors() {

        navigate("/doctors");
    }


    function handleMyAppointments() {

        navigate("/my-appointments");
    }


    if (loading) {

        return (

            <div className="loading-page">

                <h2>
                    Loading Dashboard...
                </h2>

            </div>
        );
    }


    const upcomingAppointments =
        appointments.filter(
            (appointment) =>
                appointment.status === "BOOKED"
        );


    return (

        <div className="dashboard-page">


            {/* NAVBAR */}

            <nav className="dashboard-navbar">

                <h2>
                    CareBridge
                </h2>


                <div>

                    <span>
                        {user?.name}
                    </span>


                    <button
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>


            {/* MAIN CONTENT */}

            <main className="dashboard-content">


                {/* WELCOME */}

                <div className="welcome-section">

                    <h1>
                        Welcome, {user?.name} 👋
                    </h1>

                    <p>
                        Manage your appointments and
                        healthcare information from one place.
                    </p>

                </div>


                {/* ERROR */}

                {error && (

                    <div className="message error-message">

                        {error}

                    </div>

                )}


                {/* STAT CARDS */}

                <div className="stats-container">


                    <div className="stat-card">

                        <h3>
                            {appointments.length}
                        </h3>

                        <p>
                            Total Appointments
                        </p>

                    </div>


                    <div className="stat-card">

                        <h3>
                            {upcomingAppointments.length}
                        </h3>

                        <p>
                            Upcoming Appointments
                        </p>

                    </div>


                    <div className="stat-card">

                        <h3>
                            PATIENT
                        </h3>

                        <p>
                            Account Type
                        </p>

                    </div>

                </div>


                {/* QUICK ACTIONS */}

                <div className="quick-actions">

                    <h2>
                        Quick Actions
                    </h2>


                    <div className="action-container">


                        <button
                            onClick={handleFindDoctors}
                        >
                            Find Doctors
                        </button>


                        <button
                            onClick={handleFindDoctors}
                        >
                            Book Appointment
                        </button>


                        <button
                            onClick={handleMyAppointments}
                        >
                            My Appointments
                        </button>


                    </div>

                </div>


                {/* APPOINTMENTS */}

                <div className="appointments-section">

                    <h2>
                        My Appointments
                    </h2>


                    {appointments.length === 0 ? (

                        <div>

                            <p>
                                You don't have any
                                appointments yet.
                            </p>

                            <br />

                            <button
                                onClick={handleFindDoctors}
                            >
                                Find a Doctor
                            </button>

                        </div>

                    ) : (

                        appointments.map(
                            (appointment) => (

                                <div
                                    className="appointment-card"
                                    key={appointment.id}
                                >


                                    <div>

                                        <h3>
                                            {
                                                appointment
                                                    .doctor
                                                    ?.user
                                                    ?.name
                                                || "Doctor"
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

                                    </div>


                                    <span>
                                        {
                                            appointment.status
                                        }
                                    </span>

                                </div>

                            )
                        )

                    )}

                </div>

            </main>

        </div>
    );
}