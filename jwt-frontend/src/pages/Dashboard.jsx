import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Dashboard() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

};
    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token = localStorage.getItem("token");

                const response = await axios.get(
                    "http://localhost:8080/dashboard",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setMessage(response.data);

            } catch (error) {

                console.log(error);

            }

        };

        fetchDashboard();

    }, []);

    return (
        <div>
            <h1>Dashboard</h1>

            <h2>{message}</h2>

            <button onClick={logout}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;