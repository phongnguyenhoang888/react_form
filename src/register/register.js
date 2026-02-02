import { useState } from "react"

export default function Register(){

    const [getname,setname]=useState("")
    const [getpass,setpass]=useState("")


    
        return(
            <div>
                <form>
                    <input type="text" name="email"></input>
                    <input type="password" name="pass"></input>
                    <button type="submit">clieck</button>


                </form>
            </div>
        )
}