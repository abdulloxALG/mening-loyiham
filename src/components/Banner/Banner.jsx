import React from 'react'
import "./Banner.css"

const Banner = () => {
  return (
    <div>
      <div className='dashboard-container'>
        <div className='card-students'>
            <div className='card-icon'>
                <span className='material-icons'>school</span>
            </div>
            <div className='card-content'>
                <p className='card-title'>Students</p>
                <p className='card-value'>243</p>
            </div>
        </div>

        <div className='card-course'>
            <div className='card-icon'>
                <span className="material-icons">bookmark</span>
            </div>
            <div className='card-content'>
                <p className="card-title">Course</p>
                <p className="card-value">13</p>
            </div>
        </div>

        <div className="card card-payments">
            <div className="card-icon">
                <span className="material-icons">attach_money</span>
            </div>
            <div className='card-content'>
                <p className="card-title">Payments</p>
                <p className="card-value">INR 556,000</p>
            </div>
        </div>

        <div className="card card-users">
            <div className="card-icon">
                <span className="material-icons">person</span>
            </div>
            <div className='card-content'>
                <p className="card-title">Users</p>
                <p className="card-value">3</p>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Banner