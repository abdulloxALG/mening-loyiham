import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { updateUser } from './UserRedux';

const Update = () => {
  const { id } = useParams();
  const numericId = Number(id);
  const users = useSelector((state) => state.users || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const existingUser = users.find((item) => Number(item.id) === numericId) || {};

  const [uname, setName] = useState(existingUser.name || '');
  const [uemail, setEmail] = useState(existingUser.email || '');
  const [uphone, setPhone] = useState(existingUser.phone || '');
  const [udate, setDate] = useState(existingUser.phone || '');
  const [uenroll, setEnroll] = useState(existingUser.phone || '');

  useEffect(() => {
    setName(existingUser.name || '');
    setEmail(existingUser.email || '');
    setPhone(existingUser.phone || '');
  }, [existingUser.name, existingUser.email, existingUser.phone]);

  const handleUpdate = (event) => {
    event.preventDefault();

    if (!uname.trim() || !uemail.trim()) {
      alert('Name and email are required.');
      return;
    }

    dispatch(updateUser({
      id: numericId,
      name: uname,
      email: uemail,
      phone: uphone,
      date: udate,
      enroll: uenroll,
    }));

    navigate('/');
  };

  if (!existingUser || !existingUser.id) {
    return (
      <div>
        <h3>User not found</h3>
        <p>Ko‘rsatilgan ID bo‘yicha foydalanuvchi topilmadi.</p>
      </div>
    );
  }

  return (
    <div>
      <h3>Update user</h3>
      <form onSubmit={handleUpdate}>
        <div>
          <label htmlFor="name">Name:</label>
          <input id="name" type="text" placeholder="enter name" value={uname} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input id="email" type="email" placeholder="enter email" value={uemail} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div>
          <label htmlFor="phone">Phone:</label>
          <input id="phone" type="text" placeholder="phone number" value={uphone} onChange={(e) => setPhone(e.target.value)} />
        </div>

        <div>
          <label htmlFor="enroll">Enroll Number:</label>
          <input id="enroll" type="number" placeholder="phone number" value={uenroll} onChange={(e) => setEnroll(e.target.value)} />
        </div>

        <div>
          <label htmlFor="date">Date:</label>
          <input id="date" type="date" placeholder="phone number" value={udate} onChange={(e) => setDate(e.target.value)} />
        </div>
        <button type="submit" className="btn">Update</button>
      </form>
    </div>
  );
};

export default Update;
