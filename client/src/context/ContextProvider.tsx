import  { createContext, useContext, useState } from "react"


const authContext = createContext();

const ContextProvider = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const login = (u: any) => {
        setUser(u);
    }

    return(
        <authContext.Provider value={{ user, login }}>
            {children}
        </authContext.Provider>
    )
}

export const useAuth = () => useContext(authContext);
export default ContextProvider;