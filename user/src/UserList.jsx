import { useState, useEffect } from "react";
export default function UserList(){
const [users, setUsers] = useState([])
const [loading, setLoading]  = useState(true)
useEffect(() => {
    const fetchusers = async  () =>{
        try{
            const res  = await fetch("https://dummyjson.com/users?skip=0&limit=10");
            const data = await res.json();
            setUsers(data);
            setLoading(false);
        }
        catch(error){
            console.error("not found errors", error);
            setLoading(false);
                }
    }
    fetchusers();
},[])

const handleDelete = async (id) => {
    try{
        await fetch(`https://dummyjson.com/users/${id}`)

    }
    catch(error){
        console.error("not getting deleted", error);
    }
}

if(loading) return <p>Loading users...</p>
return (
    <div className="">
        <h1>User List</h1>
        <ul>
            {users.map((u)=>{
                <li key={u._id}>
                    <p>Name : {u.name}</p>
                    <p>Email: {u.email}</p>
                </li>
            })}
        </ul>
    </div>
)



}

