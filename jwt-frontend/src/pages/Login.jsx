import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (token) {
            navigate("/dashboard");
        }

    }, [navigate]);
    const login = async () => {

    try {

        const response = await axios.post(
            "http://localhost:8080/login",
            {
                username,
                password
            }
        );

        localStorage.setItem("token", response.data.token);

        console.log("Token Saved Successfully");

        navigate("/dashboard");

    } catch (error) {

        console.log(error);

    }

    };

    return (

        <div>

            <h1>Login</h1>

            <input
                placeholder="Username"
                onChange={(e)=>setUsername(e.target.value)}
            />

            <br/>

            <input
                type="password"
                placeholder="Password"
                onChange={(e)=>setPassword(e.target.value)}
            />

            <br/>

            <button onClick={login}>

                Login

            </button>

        </div>

    );

}

export default Login;