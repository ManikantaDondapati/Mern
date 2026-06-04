import { Link } from "react-router-dom"


export const Navbar = ({setQuery, query, userName}) => {

    const UserLogOut = () => {
        localStorage.removeItem("token");
        window.location.href = '/';
    }


    return (
        <>
            <div className="bg-gray-800 p-4 text-white flex justify-between items-center">
                <div className="text-xl font-bold">
                    <Link to={'/'}>Note App</Link>
                </div>
                <div>
                    <input type="text" placeholder="Search notes..." className="bg-gray-600 px-4 py-2 rounded" value={query} onChange={(e)=>setQuery(e.target.value)} />
                </div>
                <div>
                    {!userName ? (
                        <>
                            <Link to={'/login'} className="bg-blue-500 px-4 py-2 rounded mr-4">Login</Link>
                            <Link to={'/register'} className="bg-green-500 px-4 py-2 rounded mr-4">Register</Link>
                        </>
                    ) : (
                        <>
                            <span className="mr-4">{userName}</span>
                            <button className="bg-red-500 px-4 py-2 rounded" onClick={UserLogOut}>Logout</button>
                        </>
                    )}
                </div>
            </div>
        </>
    )
}

export default Navbar;