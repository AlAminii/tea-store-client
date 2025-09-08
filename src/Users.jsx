import { useState } from "react";
import { useLoaderData } from "react-router-dom";


const Users = () => {
    const loaderData = useLoaderData()
    const [users, setUsers] = useState(loaderData)
    
    const handaleDelate = id =>{
        console.log(id)
        fetch(`http://localhost:5000/users/${id}`,{
            method: 'DELETE'
        })
        .then(res=>res.json())
        .then(data=>{
            console.log(data)
            if(data.deletedCount>0){
                alert('deletedes success')
            }

            const reamining = users.filter(user=>user._id !==id)
            setUsers(reamining)
        })
    }
  
    return (
        <div>
            <h1>This is Userss {users.length}</h1>
            <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th></th>
        <th>Name</th>
        <th>email</th>
        <th>createdAt</th>
        <th>last sign in time</th>
      </tr>
    </thead>
    <tbody>
      
     {
        users.map((user,index)=>  <tr>
        <th>{index+1}</th>
        <td>{user.name}</td>
        <td>{user.email}</td>
        <td>{user.createdAt}</td>
        <td>{user.lastSignInTime
}</td>
        <button onClick={()=> handaleDelate(user._id)} className="btn">x</button>
     
      </tr>
   )
     }
     
    </tbody>
  </table>
</div>
        </div>
    );
};

export default Users;