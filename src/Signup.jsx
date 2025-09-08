
import { useContext } from "react";
import { AuthContext } from "./Providers/Authprovider";



const Signup = () => {
const {createUser} = useContext(AuthContext)
    const handaleSignUp = e=>{
        e.preventDefault()
        const from = e.target;
        const name = from.name.value;
        const email = from.email.value;
        const pass = from.pass.value;
      
      console.log(name,email,pass) 
        createUser(email,pass)
        .then(res=>{
          console.log(res.user)

          const createdAt = res.user.metadata.creationTime
  const newUser = {name,email, createdAt}

          fetch('http://localhost:5000/users',{
            method:'POST',
            headers:{
              'content-type':'application/json'
            },
            body:JSON.stringify(newUser)
          })
          .then(res=>res.json())
          .then(data=>{
            console.log(data)
            if(data.insertedId){
              alert('user created in db')
            }
          })
        })
        .catch(err=>{
          console.log(err)
        })

        
    }

    return (
<div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col ">
    <div className="text-center ">
      <h1 className="text-5xl font-bold">SignUp now!</h1>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handaleSignUp} className="fieldset">
          <label className="label">Name</label>
          <input type="text" className="input"  name="name" placeholder="Name" />
          <label className="label">Email</label>
          <input type="email" className="input" name="email" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input"  name="pass"placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </form>
      </div>
    </div>
  </div>
</div>
    );
};

export default Signup;