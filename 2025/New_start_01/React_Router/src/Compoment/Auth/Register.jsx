import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth"
import { auth } from "../../Firebase/firebase.init";
import { useState } from "react";

export default function Register(){
    const [user, setUser] = useState(null);
    const provider = new GoogleAuthProvider();

    const signInWithGoogle = ()=>{
        signInWithPopup(auth, provider)
        .then(result=>{
            const data = (result?.user?.reloadUserInfo);
            console.log(data)
            setUser(data)
        })
        .catch(error=>{
            console.log(error);
        })
    }
    return(
        
        <>
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-center text-3xl text-blue-800">Please Register, if you do not have any account.</h1>

            <button className="text-xl border-1 p-2 mt-2 cursor-pointer" onClick={signInWithGoogle}>Signin with Google</button>
            <button className="text-xl border-1 p-2 mt-2 cursor-pointer" onClick={signOut}>SignOut</button>
        
        {
           user && <div>
            <h2>User: {user.displayName}</h2>
            <p>User Mail: {user.email}</p>
            <img src={user.photoUrl} alt="User Image" />
           </div>
        }
        
        </div>
        </>
    )
}