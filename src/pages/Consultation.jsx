import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";


export default function Consultation() {

    const navigate = useNavigate();
    const location = useLocation();


    const appointment =
        location.state?.appointment;


    const [symptoms, setSymptoms] = useState("");

    const [diagnosis, setDiagnosis] = useState("");

    const [notes, setNotes] = useState("");

    const [consultationDate, setConsultationDate] =
        useState(
            new Date()
                .toISOString()
                .split("T")[0]
        );


    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");


    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setMessage("");


        if (!symptoms.trim()) {

            setError(
                "Please enter the patient's symptoms"
            );

            return;
        }


        if (!diagnosis.trim()) {

            setError(
                "Please enter the diagnosis"
            );

            return;
        }


        if (!notes.trim()) {

            setError(
                "Please enter consultation notes"
            );

            return;
        }


        if (!appointment) {

            setError(
                "Appointment information not found"
            );

            return;
        }


        try {

            setLoading(true);


            const consultation = {

                symptoms:
                    symptoms,

                diagnosis:
                    diagnosis,

                notes:
                    notes,

                consultationDate:
                    consultationDate,

                appointment: {
                    id: appointment.id
                }

            };


            const response =
                await axios.post(
                    "http://localhost:8080/consultations",
                    consultation
                );


            console.log(
                "Consultation created:",
                response.data
            );


            setMessage(
                "Consultation saved successfully!"
            );


            setTimeout(() => {

                navigate(
                    "/prescription",
                    {
                        state: {
                            consultation:
                                response.data,
                            appointment:
                                appointment
                        }
                    }
                );

            }, 1000);

        }
        catch (error) {

            console.log(
                "Consultation error:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to save consultation"
            );

        }
        finally {

            setLoading(false);

        }
    }


    function handleBack() {

        navigate(
            "/doctor-dashboard"
        );

    }


    if (!appointment) {

        return (

            <div className="loading-page">

                <div>

                    <h2>
                        Appointment information not found.
                    </h2>


                    <button
                        onClick={handleBack}
                        style={{
                            marginTop: "20px",
                            padding: "12px 20px",
                            border: "none",
                            borderRadius: "8px",
                            background: "#087f8c",
                            color: "white",
                            cursor: "pointer"
                        }}
                    >
                        Back to Dashboard
                    </button>

                </div>

            </div>
        );
    }


    return (

        <div className="booking-page">

            <div className="booking-card">


                {/* HEADER */}

                <h1>
                    Patient Consultation
                </h1>

                <p>
                    Record consultation details
                    for the patient.
                </p>


                {/* PATIENT INFORMATION */}

                <div
                    style={{
                        background: "#f0fafa",
                        padding: "18px",
                        borderRadius: "12px",
                        marginBottom: "25px"
                    }}
                >

                    <h3
                        style={{
                            color: "#087f8c",
                            marginBottom: "10px"
                        }}
                    >
                        Patient Information
                    </h3>


                    <p>

                        <strong>
                            Patient:
                        </strong>{" "}

                        {
                            appointment
                                .patient
                                ?.user
                                ?.name
                            || "Patient"
                        }

                    </p>


                    <p>

                        <strong>
                            Appointment Date:
                        </strong>{" "}

                        {
                            appointment
                                .appointmentDate
                        }

                    </p>


                    <p>

                        <strong>
                            Appointment Time:
                        </strong>{" "}

                        {
                            appointment
                                .appointmentTime
                        }

                    </p>


                    <p>

                        <strong>
                            Reason for Visit:
                        </strong>{" "}

                        {
                            appointment
                                .reason
                            || "Not provided"
                        }

                    </p>

                </div>


                {/* ERROR */}

                {error && (

                    <div className="message error-message">

                        {error}

                    </div>

                )}


                {/* SUCCESS */}

                {message && (

                    <div className="message success-message">

                        {message}

                    </div>

                )}


                <form onSubmit={handleSubmit}>


                    {/* SYMPTOMS */}

                    <div className="form-group">

                        <label>
                            Patient Symptoms
                        </label>

                        <textarea
                            placeholder="Enter the patient's symptoms"
                            value={symptoms}
                            onChange={(event) =>
                                setSymptoms(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* DIAGNOSIS */}

                    <div className="form-group">

                        <label>
                            Diagnosis
                        </label>

                        <textarea
                            placeholder="Enter the diagnosis"
                            value={diagnosis}
                            onChange={(event) =>
                                setDiagnosis(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* NOTES */}

                    <div className="form-group">

                        <label>
                            Doctor Notes
                        </label>

                        <textarea
                            placeholder="Enter treatment notes or instructions"
                            value={notes}
                            onChange={(event) =>
                                setNotes(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* DATE */}

                    <div className="form-group">

                        <label>
                            Consultation Date
                        </label>

                        <input
                            type="date"
                            value={consultationDate}
                            onChange={(event) =>
                                setConsultationDate(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* SUBMIT */}

                    <button
                        type="submit"
                        disabled={loading}
                    >

                        {
                            loading
                                ? "Saving Consultation..."
                                : "Save Consultation"
                        }

                    </button>

                </form>


                {/* BACK */}

                <button
                    className="back-button"
                    onClick={handleBack}
                >
                    Back to Dashboard
                </button>

            </div>

        </div>
    );
}