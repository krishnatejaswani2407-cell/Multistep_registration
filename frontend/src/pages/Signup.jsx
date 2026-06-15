import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup(){

const navigate = useNavigate();

const [user,setUser] = useState({
name:"",
email:"",
password:"",
role:"USER"
});

const handleSignup = async()=>{

await axios.post(
"http://127.0.0.1:8000/signup",
user
);

alert("Signup Successful");

navigate("/login");
};

return(

<div className="container">

<h1 className="title">Signup</h1>

<input
className="input-box"
placeholder="Enter Name"
onChange={(e)=>
setUser({...user,name:e.target.value})
}
/>

<input
className="input-box"
placeholder="Enter Email"
onChange={(e)=>
setUser({...user,email:e.target.value})
}
/>

<input
className="input-box"
type="password"
placeholder="Enter Password"
onChange={(e)=>
setUser({...user,password:e.target.value})
}
/>

<select
className="select-box"
onChange={(e)=>
setUser({...user,role:e.target.value})
}
>
<option>USER</option>
<option>ADMIN</option>
</select>

<button
className="btn"
onClick={handleSignup}
>
Signup
</button>

</div>
);
}

export default Signup;