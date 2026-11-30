import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";


export default function Prescription() {

    const navigate = useNavigate();
    const location = useLocation();


    const consultation =
        location.state?.consultation;

    const appointment =
        location.state?.appointment;


    const [prescriptionDate, setPrescriptionDate] =
        useState(
            new Date()
                .toISOString()
                .split("T")[0]
        );


    const [instructions, setInstructions] =
        useState("");


    const [medicineName, setMedicineName] =
        useState("");

    const [dosage, setDosage] =
        useState("");

    const [frequency, setFrequency] =
        useState("");

    const [duration, setDuration] =
        useState("");

    const [medicineInstructions, setMedicineInstructions] =
        useState("");


    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [message, setMessage] =
        useState("");


    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setMessage("");


        if (!consultation) {

            setError(
                "Consultation information not found"
            );

            return;
        }


        if (!medicineName.trim()) {

            setError(
                "Please enter the medicine name"
            );

            return;
        }


        if (!dosage.trim()) {

            setError(
                "Please enter the medicine dosage"
            );

            return;
        }


        if (!frequency.trim()) {

            setError(
                "Please enter the medicine frequency"
            );

            return;
        }


        if (!duration.trim()) {

            setError(
                "Please enter the medicine duration"
            );

            return;
        }


        try {

            setLoading(true);


            /*
             * STEP 1
             * Create prescription
             */

            const prescriptionData = {

                prescriptionDate:
                    prescriptionDate,

                instructions:
                    instructions,

                consultation: {
                    id: consultation.id
                }

            };


            const prescriptionResponse =
                await axios.post(
                    "http://localhost:8080/prescriptions",
                    prescriptionData
                );


            console.log(
                "Prescription created:",
                prescriptionResponse.data
            );


            const prescription =
                prescriptionResponse.data;


            /*
             * STEP 2
             * Create medicine
             */

            const medicineData = {

                medicineName:
                    medicineName,

                dosage:
                    dosage,

                frequency:
                    frequency,

                duration:
                    duration,

                instructions:
                    medicineInstructions,

                prescription: {
                    id: prescription.id
                }

            };


            const medicineResponse =
                await axios.post(
                    "http://localhost:8080/medicines",
                    medicineData
                );


            console.log(
                "Medicine created:",
                medicineResponse.data
            );


            setMessage(
                "Prescription and medicine saved successfully!"
            );


            /*
             * Clear medicine fields
             */

            setMedicineName("");
            setDosage("");
            setFrequency("");
            setDuration("");
            setMedicineInstructions("");


        }
        catch (error) {

            console.log(
                "Prescription error:",
                error
            );


            setError(
                error.response?.data?.message ||
                "Failed to save prescription"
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


    if (!consultation) {

        return (

            <div className="loading-page">

                <div>

                    <h2>
                        Consultation information not found.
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
                    Create Prescription
                </h1>

                <p>
                    Add prescription and medicine
                    details for the patient.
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
                                ?.patient
                                ?.user
                                ?.name
                            || "Patient"
                        }

                    </p>


                    <p>

                        <strong>
                            Diagnosis:
                        </strong>{" "}

                        {
                            consultation
                                .diagnosis
                        }

                    </p>


                    <p>

                        <strong>
                            Symptoms:
                        </strong>{" "}

                        {
                            consultation
                                .symptoms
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


                    {/* PRESCRIPTION DATE */}

                    <div className="form-group">

                        <label>
                            Prescription Date
                        </label>

                        <input
                            type="date"
                            value={prescriptionDate}
                            onChange={(event) =>
                                setPrescriptionDate(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* GENERAL INSTRUCTIONS */}

                    <div className="form-group">

                        <label>
                            Prescription Instructions
                        </label>

                        <textarea
                            placeholder="Example: Take medicines after food and get adequate rest"
                            value={instructions}
                            onChange={(event) =>
                                setInstructions(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* MEDICINE SECTION */}

                    <div
                        style={{
                            marginTop: "30px",
                            marginBottom: "20px"
                        }}
                    >

                        <h2>
                            Medicine Details
                        </h2>

                        <p
                            style={{
                                color: "#6b7280",
                                marginTop: "5px"
                            }}
                        >
                            Enter the medicine prescribed
                            to the patient.
                        </p>

                    </div>


                    {/* MEDICINE NAME */}

                    <div className="form-group">

                        <label>
                            Medicine Name
                        </label>

                        <input
                            type="text"
                            placeholder="Example: Paracetamol"
                            value={medicineName}
                            onChange={(event) =>
                                setMedicineName(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* DOSAGE */}

                    <div className="form-group">

                        <label>
                            Dosage
                        </label>

                        <input
                            type="text"
                            placeholder="Example: 500 mg"
                            value={dosage}
                            onChange={(event) =>
                                setDosage(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* FREQUENCY */}

                    <div className="form-group">

                        <label>
                            Frequency
                        </label>

                        <select
                            value={frequency}
                            onChange={(event) =>
                                setFrequency(
                                    event.target.value
                                )
                            }
                        >

                            <option value="">
                                Select frequency
                            </option>

                            <option value="Once a day">
                                Once a day
                            </option>

                            <option value="Twice a day">
                                Twice a day
                            </option>

                            <option value="Three times a day">
                                Three times a day
                            </option>

                            <option value="Four times a day">
                                Four times a day
                            </option>

                            <option value="Before food">
                                Before food
                            </option>

                            <option value="After food">
                                After food
                            </option>

                            <option value="As needed">
                                As needed
                            </option>

                        </select>

                    </div>


                    {/* DURATION */}

                    <div className="form-group">

                        <label>
                            Duration
                        </label>

                        <input
                            type="text"
                            placeholder="Example: 5 days"
                            value={duration}
                            onChange={(event) =>
                                setDuration(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* MEDICINE INSTRUCTIONS */}

                    <div className="form-group">

                        <label>
                            Medicine Instructions
                        </label>

                        <textarea
                            placeholder="Example: Take after food"
                            value={
                                medicineInstructions
                            }
                            onChange={(event) =>
                                setMedicineInstructions(
                                    event.target.value
                                )
                            }
                        />

                    </div>


                    {/* SAVE */}

                    <button
                        type="submit"
                        disabled={loading}
                    >

                        {
                            loading
                                ? "Saving Prescription..."
                                : "Save Prescription"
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