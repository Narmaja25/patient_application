import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    let [data, setData] = useState({
        email: "",
        password: ""
    })
    let [message, setMessage] = useState("");

    function handleData(e) {
        setData((prevData) => ({
            ...prevData, [e.target.name]: e.target.value
        }))
    }

    let nav = useNavigate();

  let handleSubmit = async (e) => {
        try {
            e.preventDefault();
            let resp = await axios.post('https://api-bdti.onrender.com/login', data);
            setMessage('Patient Login Successfully....')
            let userData = JSON.parse(localStorage.getItem("users"));
            if (userData.email === data.email && userData.password === data.password) {
                console.log("Login Successfully");
                localStorage.setItem("user", data.email);
            }
            setTimeout(() => {
                nav('/')
            }, 3000)
        } catch (error) {
            console.error(error);
            setMessage("Please enter the valid email & password")
        }

    }

    return (
        <>
            <form className="w-50 m-auto border border-5 rounded mt-5 p-5" onSubmit={handleSubmit}>
                <h1 className="text-center">Patient Login</h1>
                {message && <p className="alert alert-info text-center">{message}</p>}
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Email</label>
                    <input type="email" className="form-control" id="formGroupExampleInput" placeholder="Enter your Email" name="email" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Password</label>
                    <input type="password" className="form-control" id="formGroupExampleInput" placeholder="Enter your Password" name="password" onChange={handleData} />
                </div>
                <div className="mb-3">
                    <button className="btn btn-primary">Login</button>
                </div>
            </form>
        </>
    )
}

export default Login;