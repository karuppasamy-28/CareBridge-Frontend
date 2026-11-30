import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function AdminDashboard() {

    const navigate = useNavigate();


    // Get logged-in user from localStorage
    const storedUser =
        localStorage.getItem("loggedUser");

    const loggedUser =
        storedUser
            ? JSON.parse(storedUser)
            : null;


    const [users, setUsers] = useState([]);

    const [doctors, setDoctors] = useState([]);

    const [patients, setPatients] = useState([]);

    const [appointments, setAppointments] = useState([]);


    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");


    const [doctorForm, setDoctorForm] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        specialization: "",
        qualification: "",
        experience: "",
        location: "",
        consultationFee: ""
    });


    useEffect(() => {

        if (!loggedUser || loggedUser.role !== "ADMIN") {

            navigate("/login");

            return;
        }


        loadDashboard();

    }, []);


    async function loadDashboard() {

        try {

            setLoading(true);


            const [
                usersResponse,
                doctorsResponse,
                patientsResponse,
                appointmentsResponse
            ] = await Promise.all([

                axios.get("http://localhost:8080/users"),

                axios.get("http://localhost:8080/doctors"),

                axios.get("http://localhost:8080/patients"),

                axios.get("http://localhost:8080/appointments")

            ]);


            setUsers(usersResponse.data);

            setDoctors(doctorsResponse.data);

            setPatients(patientsResponse.data);

            setAppointments(appointmentsResponse.data);


        } catch (error) {

            console.log("Admin dashboard error:", error);

            setError("Failed to load dashboard data");

        } finally {

            setLoading(false);

        }
    }


    function handleDoctorChange(event) {

        const { name, value } = event.target;


        setDoctorForm({
            ...doctorForm,
            [name]: value
        });

    }


    async function handleAddDoctor(event) {

        event.preventDefault();

        setMessage("");

        setError("");


        if (
            !doctorForm.name ||
            !doctorForm.email ||
            !doctorForm.password ||
            !doctorForm.phone ||
            !doctorForm.specialization ||
            !doctorForm.qualification ||
            !doctorForm.experience ||
            !doctorForm.location ||
            !doctorForm.consultationFee
        ) {

            setError("Please fill all doctor fields");

            return;
        }


        try {

            const doctorData = {

                name: doctorForm.name,

                email: doctorForm.email,

                password: doctorForm.password,

                phone: doctorForm.phone,

                specialization: doctorForm.specialization,

                qualification: doctorForm.qualification,

                experience: Number(doctorForm.experience),

                location: doctorForm.location,

                consultationFee:
                    Number(doctorForm.consultationFee)

            };


            await axios.post(
                "http://localhost:8080/admin/add-doctor",
                doctorData
            );


            setMessage("Doctor added successfully!");


            setDoctorForm({

                name: "",

                email: "",

                password: "",

                phone: "",

                specialization: "",

                qualification: "",

                experience: "",

                location: "",

                consultationFee: ""

            });


            loadDashboard();


        } catch (error) {

            console.log("Add doctor error:", error);


            setError(
                error.response?.data?.message ||
                "Failed to add doctor"
            );

        }

    }


    async function handleDeleteUser(userId) {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this user?"
            );


        if (!confirmDelete) {

            return;

        }


        try {

            await axios.delete(
                `http://localhost:8080/users/${userId}`
            );


            setMessage("User deleted successfully");

            loadDashboard();


        } catch (error) {

            console.log("Delete user error:", error);


            setError(
                error.response?.data?.message ||
                "Failed to delete user"
            );

        }

    }


    function handleLogout() {

        // Remove the same key used during login
        localStorage.removeItem("loggedUser");

        navigate("/login");

    }


    if (loading) {

        return (

            <div className="loading-container">

                <h2>
                    Loading admin dashboard...
                </h2>

            </div>

        );

    }


    return (

        <div className="admin-page">


            {/* ================= HEADER ================= */}

            <header className="dashboard-header">

                <div className="logo">
                    CareBridge
                </div>


                <div className="header-right">

                    <span>
                        Admin
                    </span>


                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </header>


            {/* ================= MAIN CONTENT ================= */}

            <main className="admin-container">


                <div className="page-header">

                    <h1>
                        Admin Dashboard
                    </h1>

                    <p>
                        Manage doctors, users and appointments.
                    </p>

                </div>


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


                {/* ================= STATISTICS ================= */}

                <div className="stats-grid">


                    <div className="stat-card">

                        <h2>
                            {users.length}
                        </h2>

                        <p>
                            Total Users
                        </p>

                    </div>


                    <div className="stat-card">

                        <h2>
                            {doctors.length}
                        </h2>

                        <p>
                            Doctors
                        </p>

                    </div>


                    <div className="stat-card">

                        <h2>
                            {patients.length}
                        </h2>

                        <p>
                            Patients
                        </p>

                    </div>


                    <div className="stat-card">

                        <h2>
                            {appointments.length}
                        </h2>

                        <p>
                            Total Appointments
                        </p>

                    </div>

                </div>


                {/* ================= ADD DOCTOR ================= */}

                <section className="admin-section">

                    <h2>
                        Add New Doctor
                    </h2>

                    <p className="section-subtitle">
                        Create a doctor account and profile.
                    </p>


                    <form
                        className="doctor-form"
                        onSubmit={handleAddDoctor}
                    >


                        <div className="form-row">


                            <div className="form-group">

                                <label>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={doctorForm.name}
                                    onChange={handleDoctorChange}
                                    placeholder="Enter doctor name"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={doctorForm.email}
                                    onChange={handleDoctorChange}
                                    placeholder="Enter email"
                                />

                            </div>

                        </div>


                        <div className="form-row">


                            <div className="form-group">

                                <label>
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    value={doctorForm.password}
                                    onChange={handleDoctorChange}
                                    placeholder="Create password"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Phone
                                </label>

                                <input
                                    type="text"
                                    name="phone"
                                    value={doctorForm.phone}
                                    onChange={handleDoctorChange}
                                    placeholder="Enter phone number"
                                />

                            </div>

                        </div>


                        <div className="form-row">


                            <div className="form-group">

                                <label>
                                    Specialization
                                </label>

                                <input
                                    type="text"
                                    name="specialization"
                                    value={doctorForm.specialization}
                                    onChange={handleDoctorChange}
                                    placeholder="Example: Cardiologist"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Qualification
                                </label>

                                <input
                                    type="text"
                                    name="qualification"
                                    value={doctorForm.qualification}
                                    onChange={handleDoctorChange}
                                    placeholder="Example: MBBS, MD"
                                />

                            </div>

                        </div>


                        <div className="form-row">


                            <div className="form-group">

                                <label>
                                    Experience
                                </label>

                                <input
                                    type="number"
                                    name="experience"
                                    value={doctorForm.experience}
                                    onChange={handleDoctorChange}
                                    placeholder="Years of experience"
                                    min="0"
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Consultation Fee
                                </label>

                                <input
                                    type="number"
                                    name="consultationFee"
                                    value={doctorForm.consultationFee}
                                    onChange={handleDoctorChange}
                                    placeholder="Example: 700"
                                    min="0"
                                />

                            </div>

                        </div>


                        <div className="form-group">

                            <label>
                                Location
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={doctorForm.location}
                                onChange={handleDoctorChange}
                                placeholder="Example: Madurai"
                            />

                        </div>


                        <button
                            type="submit"
                            className="primary-btn"
                        >
                            Add Doctor
                        </button>


                    </form>

                </section>


                {/* ================= USERS ================= */}

                <section className="admin-section">

                    <h2>
                        Registered Users
                    </h2>


                    <div className="table-container">

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        ID
                                    </th>

                                    <th>
                                        Name
                                    </th>

                                    <th>
                                        Email
                                    </th>

                                    <th>
                                        Phone
                                    </th>

                                    <th>
                                        Role
                                    </th>

                                    <th>
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {users.map(function (user) {

                                    return (

                                        <tr key={user.id}>

                                            <td>
                                                {user.id}
                                            </td>

                                            <td>
                                                {user.name}
                                            </td>

                                            <td>
                                                {user.email}
                                            </td>

                                            <td>
                                                {user.phone}
                                            </td>

                                            <td>

                                                <span className="role-badge">
                                                    {user.role}
                                                </span>

                                            </td>

                                            <td>

                                                {user.role !== "ADMIN" && (

                                                    <button
                                                        className="delete-btn"
                                                        onClick={() =>
                                                            handleDeleteUser(
                                                                user.id
                                                            )
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                )}

                                            </td>

                                        </tr>

                                    );

                                })}

                            </tbody>

                        </table>

                    </div>

                </section>


                {/* ================= DOCTORS ================= */}

                <section className="admin-section">

                    <h2>
                        Registered Doctors
                    </h2>


                    <div className="doctor-admin-grid">

                        {doctors.map(function (doctor) {

                            return (

                                <div
                                    className="admin-doctor-card"
                                    key={doctor.id}
                                >

                                    <div className="doctor-icon">
                                        👨‍⚕️
                                    </div>

                                    <h3>
                                        {doctor.user?.name}
                                    </h3>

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
                                            Fee:
                                        </strong>{" "}
                                        ₹{doctor.consultationFee}
                                    </p>

                                </div>

                            );

                        })}

                    </div>

                </section>


                {/* ================= APPOINTMENTS ================= */}

                <section className="admin-section">

                    <h2>
                        Appointment Overview
                    </h2>


                    <div className="appointment-summary">


                        <div>

                            <strong>
                                {appointments.length}
                            </strong>

                            <span>
                                Total
                            </span>

                        </div>


                        <div>

                            <strong>
                                {
                                    appointments.filter(
                                        appointment =>
                                            appointment.status === "BOOKED"
                                    ).length
                                }
                            </strong>

                            <span>
                                Booked
                            </span>

                        </div>


                        <div>

                            <strong>
                                {
                                    appointments.filter(
                                        appointment =>
                                            appointment.status === "COMPLETED"
                                    ).length
                                }
                            </strong>

                            <span>
                                Completed
                            </span>

                        </div>


                        <div>

                            <strong>
                                {
                                    appointments.filter(
                                        appointment =>
                                            appointment.status === "CANCELLED"
                                    ).length
                                }
                            </strong>

                            <span>
                                Cancelled
                            </span>

                        </div>


                    </div>

                </section>


            </main>

        </div>

    );
}
