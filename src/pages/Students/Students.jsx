import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import musur from "../../assets/Vector (9).png"
import qalam from "../../assets/Vector (10).png"
import { deleteUser } from '../../UserRedux';
import "./Students.css";

const Students = () => {
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();

  const handleDelete = (id) => {
    dispatch(deleteUser({ id }));
  };
  // console.log(users);
  

  return (
    <div>
      <div className='ikta-knopkani-orovchisi'>
        <h2 className='studentlani-sarlavhasi'>Student List</h2>
      <Link to="/create"><button className='btn-create'>ADD NEW STUDENT</button></Link>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Enroll number</th>
            <th>Date of admission</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td style={{height: "50px", width: "50px",}}><img style={{width: "100%", height: "100%", objectPosition: "center", objectFit: "cover",}} src={(user.url).length < 25 ? "https://www.shareicon.net/data/512x512/2016/09/15/829466_man_512x512.png" : user.url} alt={user.name} /> </td>  
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.enroll}</td>
              <td>{user.date}</td>
              <td>
                <Link to={`/edit/${user.id}`} className='btn'><img src={qalam} alt="" /></Link>
                <button onClick={() => handleDelete(user.id)} className='btn'><img src={musur} alt="" /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Students;