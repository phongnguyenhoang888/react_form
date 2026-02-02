import { useState } from "react";

import Err from "./err1";

export default function Login_err() {

  const [getinput, setinput] = useState({
    email: "",
    pass: ""
  });

  const [err, seterr] = useState({});

  // xử lý input
  const xulyinput = (e) => {
    const { getename, setname } = e.target;
    setinput((state) => ({
      ...state,
      [getename]: setname
    }));
  };

  // xử lý form
  function xulyfom(e) {
    e.preventDefault();

    let error = [];
    let x= true;
    if (getinput.email === "") {
      error.email = "Vui lòng nhập email";
      x=false;
    }

    if (getinput.pass === "") {
      error.pass = "Vui lòng nhập mật khẩu";
      x=false;
    }

    seterr(error);

    if(x=true){
        alert("dang nhap thanh cong")
    }

  
  }

  return (
    <div>
      <h1>Xử lý login</h1>

<form onSubmit={xulyfom}>
  <div>
    <Err error={err.email} />
    <input type="text" name="email" onChange={xulyinput} />
  </div>

  <div>
    <input type="password" name="pass" onChange={xulyinput} />
    <Err error={err.pass} />
  </div>

  <button type="submit">Click</button>
</form>

    </div>
  );
}
