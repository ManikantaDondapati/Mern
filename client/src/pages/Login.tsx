import axios from "axios";
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/ContextProvider";

export const Login = ()=>{

    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const navigate = useNavigate();
    const { login } = useAuth();
    console.log("Login page render",login);

    const SubmitResgisterData = async (e:any)=>{
        e.preventDefault();
         try {
            const response = await axios.post(
                "http://localhost:5000/api/data/login",
                { email, password },
            );
            console.log("response.data --->", response.data);
            if(response.data.success){
                login(response.data.user);
                localStorage.setItem('token',response.data.token)
                navigate('/')
            }
        } catch (err) {
            console.error("Login error:", err);
        }
    }

    return(
        <>
        <div className="flex justify-center items-center min-h-screen bg-gray=-1oo">
            <div className="border shadow p-6 w-80 bg-white">
            <h2 className="text-2xl font-bold mb-4">LOGIN</h2>
            <form>

                <div className="mb-4">
                    <label className="block text-gray-700">Email</label>
                    <input value={email} type="text" placeholder="Enter a Email" className="w-full px-3 py-2 border" onChange={(e)=>setEmail(e.target.value)} />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Password</label>
                    <input value={password} type="text" placeholder="Enter a Password" className="w-full px-3 py-2 border" onChange={(e)=>setPassword(e.target.value)} />
                </div>

                <div className="mb-4">
                    <button type="submit" className="w-full bg-teal-600 text-white py-2" onClick={SubmitResgisterData}>Login</button>
                    <p className="text-center">Don't Have an account please register? <Link to={'/register'}>Register</Link></p>
                </div>
            </form>
            </div>
        </div>
        </>
    )
}