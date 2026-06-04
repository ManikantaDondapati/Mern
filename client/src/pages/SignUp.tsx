import axios from "axios";
import { useState } from "react"
import { Link } from "react-router-dom";

export const SignUp = ()=>{

    const [name, setName] = useState<string>();
    const [email, setEmail] = useState<string>();
    const [password, setPassword] = useState<string>();

    const SubmitResgisterData = async (e:any)=>{
        e.preventDefault();
         try {
            const response = await axios.post(
                "http://localhost:5000/api/data/register",
                { name, email, password },
            );
            console.log("response.data --->", response.data);
            // handle success (navigate, show message, clear form, etc.)
        } catch (err) {
            console.error("Register error:", err);
            // show user-friendly error message
        }
    }

    return(
        <>
        <div className="flex justify-center items-center min-h-screen bg-gray=-1oo">
            <div className="border shadow p-6 w-80 bg-white">
            <h2 className="text-2xl font-bold mb-4">SIGN UP</h2>
            <form>
                <div className="mb-4">
                    <label className="block text-gray-700">Name</label>
                    <input value={name} type="text" placeholder="Enter a name" className="w-full px-3 py-2 border" onChange={(e)=>setName(e.target.value)}/>
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Email</label>
                    <input value={email} type="text" placeholder="Enter a Email" className="w-full px-3 py-2 border" onChange={(e)=>setEmail(e.target.value)} />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700">Password</label>
                    <input value={password} type="text" placeholder="Enter a Password" className="w-full px-3 py-2 border" onChange={(e)=>setPassword(e.target.value)} />
                </div>

                <div className="mb-4">
                    <button type="submit" className="w-full bg-teal-600 text-white py-2" onClick={SubmitResgisterData}> Sing up</button>
                    <p className="text-center">Already have an account? <Link to={'/login'}>Login</Link></p>
                </div>
            </form>
            </div>
        </div>
        </>
    )
}