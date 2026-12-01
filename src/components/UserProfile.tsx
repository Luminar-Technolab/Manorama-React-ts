import type React from "react";
import { useRef, useState } from "react";

interface UserProps{
    name:string;
    age:number;
    email:string;
}

function UserProfile({name,age,email}:UserProps) {
   
    const [username,setUsername] = useState("")
    const inputRef = useRef<HTMLInputElement>(null)


    const handleClick = (event:React.MouseEvent<HTMLButtonElement>)=>{
        console.log(event.target);        
       console.log("Button Clicked");
       inputRef.current?.focus()
    }

    const handleChange = (event:React.ChangeEvent<HTMLInputElement>)=>{
        setUsername(event.target.value)
    }

    return (
        <div>
            <h2>User Profile</h2>
            <h3>{name} </h3>
            <p>Age : {age}</p>
            <p>Email : {email} </p>

            <button className="btn btn-primary" onClick={handleClick}>Show Details</button>
            <input ref={inputRef} onChange={handleChange} className="form-control w-50 m-5" type="text" placeholder="Enter username" />
            <p> Username : {username} </p>
        </div>
    )
}

export default UserProfile