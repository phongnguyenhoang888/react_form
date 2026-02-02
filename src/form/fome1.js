import { useState } from "react"



export default function Fom(){


    const [getmail,setmail] = useState("");
    const [getitem,setitem] =useState("");
    const [Err1,setEr11]=useState("");


    const  mail =(e)=>{
        setmail(e.target.value)
    }



        const  pass =(e)=>{
        setitem(e.target.value)
    }

function xulyfom(e){
    
    e.prevenDefault();

}
    return(
        <div>
            <h1>xu ly form</h1>
            <form onSubmit={xulyfom}>
                <input type="text" value={getmail} onChange={mail}></input><br>
                </br>
                <input type="text" value={getitem}  onChange={pass}></input>
                <button type="submit">click</button>
            </form>
        </div>
    )
}