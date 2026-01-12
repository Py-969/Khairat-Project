import { useEffect, useState } from "react";


function Daftarlasial(){
    // const [count, setCount] = useState(0); 

    // useEffect(()=>{
    //     console.log("Component Mounted!");  

    //     return ()=> console.log("Component will unmount!"); 
    // }, []); 

    // const [sometext, setSomeText] = useState(""); 

    // const handlesomeshit = (e)=>{setSomeText(e.target.value)}

    const [somevar, setsomevar] = useState({name:"", email:"", password: ""}); 
    
    const handleshit = (e)=>{
        setsomevar({...somevar, [e.target.name]: e.target.value}); 
    }

    const handlesubmit = (e) => {
        e.preventDefault(); 

    }
    return(
    //   <div>
    //     <p>{count}</p>
    //     <button onClick={()=>setCount(count+1)}>Click</button>
  
    //     <p>{sometext}</p>
    //     <input onChange={handlesomeshit}></input>


    //   </div>
    <div className="container">
        <form onSubmit={handlesubmit}>
            <input name="name" onChange={handleshit}></input>

        </form>
    </div>
    
    );
}


export default Daftarlasial