import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import PatientDashboard from "./pages/PatientDashboard";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";

import DoctorDashboard from "./pages/DoctorDashboard";
import Consultation from "./pages/Consultation";
import Prescription from "./pages/Prescription";

import AdminDashboard from "./pages/AdminDashboard";


export default function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Authentication */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />


                {/* Patient */}

                <Route
                    path="/patient-dashboard"
                    element={<PatientDashboard />}
                />

                <Route
                    path="/doctors"
                    element={<Doctors />}
                />

                <Route
                    path="/book-appointment"
                    element={<BookAppointment />}
                />

                <Route
                    path="/my-appointments"
                    element={<MyAppointments />}
                />


                {/* Doctor */}

                <Route
                    path="/doctor-dashboard"
                    element={<DoctorDashboard />}
                />

                <Route
                    path="/consultation"
                    element={<Consultation />}
                />

                <Route
                    path="/prescription"
                    element={<Prescription />}
                />


                {/* Admin */}

                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />


                {/* Default */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

            </Routes>

        </BrowserRouter>

    );
}