import { useState } from "react";
import axios from "axios";
import {
    Link,
    useNavigate
} from "react-router-dom";


export default function Login() {

    const navigate = useNavigate();


    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");


    async function handleLogin(event) {

        event.preventDefault();

        setError("");
        setSuccess("");


        if (email.trim() === "") {

            setError("Please enter your email");

            return;
        }


        if (password.trim() === "") {

            setError("Please enter your password");

            return;
        }


        try {

            setLoading(true);


            const response = await axios.post(
                "http://localhost:8080/login",
                {
                    email: email,
                    password: password
                }
            );


            const user = response.data;


            console.log("Logged in user:", user);


            localStorage.setItem(
              "loggedUser",
            JSON.stringify(user));


            setSuccess("Login successful!");


            if (user.role === "PATIENT") {

                navigate("/patient-dashboard");

            }
            else if (user.role === "DOCTOR") {

                navigate("/doctor-dashboard");

            }
            else if (user.role === "ADMIN") {

                navigate("/admin-dashboard");

            }
            else {

                setError("Invalid user role");

            }

        }
        catch (error) {

            console.log("Login error:", error);


            setError(
                error.response?.data?.message ||
                "Invalid email or password"
            );

        }
        finally {

            setLoading(false);

        }
    }


    return (

        <div className="login-page">

            <div className="login-container">


                {/* LEFT SIDE */}

                <div className="login-left">

                    <h1>
                        CareBridge
                    </h1>

                    <h2>
                        Your Health, Our Priority.
                    </h2>

                    <p>
                        Book appointments, connect with doctors,
                        manage consultations and keep your medical
                        information organized in one secure place.
                    </p>

                </div>


                {/* RIGHT SIDE */}

                <div className="login-right">

                    <div className="login-card">

                        <h2>
                            Welcome Back
                        </h2>

                        <p className="login-subtitle">
                            Login to your CareBridge account
                        </p>


                        {/* ERROR */}

                        {error && (

                            <div className="message error-message">

                                {error}

                            </div>

                        )}


                        {/* SUCCESS */}

                        {success && (

                            <div className="message success-message">

                                {success}

                            </div>

                        )}


                        <form onSubmit={handleLogin}>


                            {/* EMAIL */}

                            <div className="form-group">

                                <label>
                                    Email
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                />

                            </div>


                            {/* PASSWORD */}

                            <div className="form-group">

                                <label>
                                    Password
                                </label>


                                <div className="password-container">

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(event) =>
                                            setPassword(
                                                event.target.value
                                            )
                                        }
                                    />


                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >

                                        {
                                            showPassword
                                                ? "Hide"
                                                : "Show"
                                        }

                                    </button>

                                </div>

                            </div>


                            {/* LOGIN BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                            >

                                {
                                    loading
                                        ? "Logging in..."
                                        : "Login"
                                }

                            </button>

                        </form>


                        {/* REGISTER LINK */}

                        <p className="register-text">

                            Don't have an account?

                            <Link to="/register">
                                Register
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}