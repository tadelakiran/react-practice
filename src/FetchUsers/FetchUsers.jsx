import axios from 'axios';
import React, { useEffect, useState } from 'react'

function FetchUsers() {
    const [data , setData]= useState([]);
    const [error , setError] = useState("");
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
    
        const fetchUsers = async ()=>{
            try{
                const resp = await axios.get("https://jsonplaceholder.typicode.com/users");
                setData(resp.data);
                console.log(resp);
            }catch(err){
                setError("Failed to fetch data...")
            }finally{
                setLoading(false);
            }
        }
        fetchUsers();
    },[]);

    if(error){
        return <h2>Error.....{error}</h2>
    }
    if(loading){
        return <h2>is loading.....</h2>
    }
  return (
    <div>
      <h2>Users Data</h2>
      <ul>
        {
            data.map((user)=>(
                 <div key={user.id} className='w-full flex flex-col justify-center items-center border border-black p-5'>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <br />
                </div>
            ))
        }
      </ul>
    </div>
  )
}

export default FetchUsers
