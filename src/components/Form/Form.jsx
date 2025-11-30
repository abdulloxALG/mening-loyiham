import React, { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import "./Form.css"

const Form = ({ isSigned, setIsSigned }) => {
    const emailRef = useRef();
    const passwordRef = useRef();
    const navigate = useNavigate();

    const submitHandler = (e) => {
        e.preventDefault();

        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        if (email === "abdulloh@gmail.com" && password === "1234") {
            setIsSigned(true);
            navigate("/home");
        } else {
            alert("noto'g'ri");
        }
    };
    
  return (
    <div className='eng-kattasi'>
        <form className='forrm' onSubmit={submitHandler} >
            <h1 className='heading-one'>CRUD OPERATIONS</h1>
            <h3 className='heading-three'>SIGN IN</h3>
            <label className='email-label'>ewmail</label>
            <input ref={emailRef} className='email-input' type="text" placeholder='enter your email' />
            <label className='password-label'>password</label>
            <input ref={passwordRef} className='pass-input' type="password" placeholder='enter-your passsssswor' />
            <button className='sign-btn'>SIGN IN</button>
        </form>
    </div>
  )
}

export default Form