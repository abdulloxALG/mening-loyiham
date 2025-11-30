import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Link } from "react-router-dom"
import { addUser } from './UserRedux'
import "./create.css"

const Create = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [url, setUrl] = useState('')
    const [phone, setPhone] = useState('')
    const [enroll, setEnroll] = useState('')
    const [date, setDate] = useState('')
    const users = useSelector((state) => state.users);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();

        const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;

        dispatch(addUser({ id: newId, name, email, url, phone, enroll, date }))
        navigate('/')
    }

    return (
        <div>
            <div>
                <form onSubmit={handleSubmit} className="forum">
                    <h2>Add users</h2>
                    <input className="urlniki" type="url" onChange={(e) => setUrl(e.target.value)} placeholder="Image link" />
                    <input className="firstnameniki" onChange={(e) => setName(e.target.value)} type="text" placeholder="Firstname" />
                    <input className="emailniki" onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" />
                    <input className="numberniki" type="number" onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" />
                    <input className="yanabittanum" type="number" onChange={(e) => setEnroll(e.target.value)} placeholder="Enroll number" />
                    <input className="dateniki" onChange={(e) => setDate(e.target.value)} type="date" />
                    <button className="sub-btn" type="submit">Submit</button>
                </form>
            </div>
        </div>
    )
}

export default Create