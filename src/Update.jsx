import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import { updateUser } from './UserRedux';

const Update = () => {
    const {id} = useParams();
    const users = useSelector((state) => state.users);
    const existingUser = users.filter(item => item.id == id);
    const {name, email, phone, } = existingUser[0];
    const [uname, setName] = useState(name)
    const [uemail, setEmail] = useState(email)
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleUpdate = (event) => {
        event.preventDefault();
        dispatch(updateUser({
            id: id,
            name: uname,
            email: uemail
        }))
    }
  return (
    <div>
        <div>
            <h3>update user</h3>
            <form onSubmit={handleUpdate}>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input type="text" placeholder='enter name' value={uname} onChange={e => setName(e.target.value)}/>
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" placeholder='enter email' value={uemail} onChange={e => setEmail(e.target.value )}/>
                </div>
                <div>
                    <label htmlFor="phone">Phene:</label>
                    <input type="number" placeholder='phone number' value={unumber} />
                </div>
                <button className='btn'>update</button>
                
            </form>
        </div>
    </div>
  )
}

export default Update