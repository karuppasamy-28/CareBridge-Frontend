import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Doctors() {

    const navigate = useNavigate();

    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadDoctors();
    }, []);

    async function loadDoctors() {

        try {

            setLoading(true);
            setError("");

            const response = await axios.get(
                "http://localhost:8080/doctors"
            );

            setDoctors(response.data);

        }
        catch (error) {

            console.log(
                "Doctor loading error:",
                error
            );

            setError(
                "Failed to load doctors"
            );

        }
        finally {

            setLoading(false);

        }
    }


    const filteredDoctors = doctors.filter(
        function (doctor) {

            const doctorName =
                doctor.user?.name || "";

            const doctorSpecialization =
                doctor.specialization || "";

            const doctorLocation =
                doctor.location || "";


            const searchText =
                search.toLowerCase();


            const matchesSearch =
                doctorName
                    .toLowerCase()
                    .includes(searchText) ||

                doctorSpecialization
                    .toLowerCase()
                    .includes(searchText) ||

                doctorLocation
                    .toLowerCase()
                    .includes(searchText);


            const matchesSpecialization =
                specialization === "" ||
                doctorSpecialization === specialization;


            return (
                matchesSearch &&
                matchesSpecialization
            );
        }
    );


    const specializations = [
        ...new Set(
            doctors.map(
                doctor => doctor.specialization
            )
        )
    ];


    function handleBookAppointment(doctor) {

        navigate(
            "/book-appointment",
            {
                state: {
                    doctor: doctor
                }
            }
        );
    }


    if (loading) {

        return (
            <div className="loading-container">

                <h2>
                    Loading doctors...
                </h2>

            </div>
        );
    }


    return (

        <div className="doctors-page">

            {/* ================= HEADER ================= */}

            <div className="page-header">

                <h1>
                    Find a Doctor
                </h1>

                <p>
                    Search and book an appointment
                    with the right doctor.
                </p>

            </div>


            {/* ================= SEARCH SECTION ================= */}

            <div className="doctor-search-card">

                <div className="search-row">

                    <div className="search-box">

                        <label>
                            Search Doctor
                        </label>

                        <input
                            type="text"
                            value={search}
                            onChange={
                                event =>
                                    setSearch(
                                        event.target.value
                                    )
                            }
                            placeholder="Search by doctor name, specialization or location"
                        />

                    </div>


                    <div className="search-box">

                        <label>
                            Specialization
                        </label>

                        <select
                            value={specialization}
                            onChange={
                                event =>
                                    setSpecialization(
                                        event.target.value
                                    )
                            }
                        >

                            <option value="">
                                All Specializations
                            </option>

                            {specializations.map(
                                (item) => (

                                    <option
                                        key={item}
                                        value={item}
                                    >
                                        {item}
                                    </option>

                                )
                            )}

                        </select>

                    </div>

                </div>

            </div>


            {/* ================= ERROR ================= */}

            {error && (

                <div className="error-message">

                    {error}

                </div>

            )}


            {/* ================= RESULTS ================= */}

            <div className="doctor-results-header">

                <h2>
                    Available Doctors
                </h2>

                <span>
                    {filteredDoctors.length}
                    {" "}
                    doctor(s) found
                </span>

            </div>


            {filteredDoctors.length === 0 ? (

                <div className="empty-state">

                    <h3>
                        No doctors found
                    </h3>

                    <p>
                        Try changing your search
                        or specialization filter.
                    </p>

                </div>

            ) : (

                <div className="doctor-grid">

                    {filteredDoctors.map(
                        (doctor) => (

                            <div
                                className="doctor-card"
                                key={doctor.id}
                            >

                                <div className="doctor-icon">
                                    👨‍⚕️
                                </div>


                                <h2>
                                    {
                                        doctor.user?.name ||
                                        "Doctor"
                                    }
                                </h2>


                                <p className="doctor-specialization">

                                    {
                                        doctor.specialization
                                    }

                                </p>


                                <div className="doctor-details">

                                    <p>
                                        <strong>
                                            Qualification:
                                        </strong>

                                        {" "}

                                        {
                                            doctor.qualification
                                        }
                                    </p>


                                    <p>
                                        <strong>
                                            Experience:
                                        </strong>

                                        {" "}

                                        {
                                            doctor.experience
                                        }
                                        {" "}
                                        years
                                    </p>


                                    <p>
                                        <strong>
                                            Location:
                                        </strong>

                                        {" "}

                                        {
                                            doctor.location
                                        }
                                    </p>


                                    <p>
                                        <strong>
                                            Consultation Fee:
                                        </strong>

                                        {" ₹"}

                                        {
                                            doctor.consultationFee
                                        }
                                    </p>

                                </div>


                                <button
                                    className="primary-btn"
                                    onClick={() =>
                                        handleBookAppointment(
                                            doctor
                                        )
                                    }
                                >
                                    Book Appointment
                                </button>

                            </div>

                        )
                    )}

                </div>

            )}

        </div>
    );
}