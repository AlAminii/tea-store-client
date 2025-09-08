import { useContext } from "react";
import { AuthContext } from "./Providers/Authprovider";


const SignIn = () => {
    const {signInUser} = useContext(AuthContext)
    const handaleSignIn = e=>{
        e.preventDefault()
        const from = e.target;
       
        const email = from.email.value;
        const pass = from.pass.value;
        console.log(email,pass)
        signInUser(email,pass)
        .then(res=>{
            console.log("user loogind",res.user)

            const signInInfo = {
                email,
                lastSignInTime:res.user?.metadata?.lastSignInTime


            }

            fetch('http://localhost:5000/users',{
                method: 'PATCH',
                headers:{
                    'content-type': 'application/json'
                },
                body:JSON.stringify(signInInfo)
            })
            .then(res=>res.json())
            .then(data=>{
                console.log(data)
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
      <h1 className="text-5xl font-bold">SignIn now!</h1>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handaleSignIn}  className="fieldset">
         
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

export default SignIn;