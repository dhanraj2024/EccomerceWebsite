import { createContext, useState } from "react";

export let UserContext=createContext();

function UserProvider(props)
{
let [users, setUser]=useState(null);
return(
<UserContext.Provider value={{users, setUser}}>
{props.children}
</UserContext.Provider>
)
}

export default UserProvider;