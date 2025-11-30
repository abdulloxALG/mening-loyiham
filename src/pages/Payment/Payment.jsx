import React from 'react'
import "./Payment.css"
import koz from "../../assets/Vector (8).png"

const Payment = () => {
  return (
    <div>
      <div class="container">
    <h2>Payment Details</h2>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Payment Schedule</th>
          <th>Bill Number</th>
          <th>Amount Paid</th>
          <th>Balance amount</th>
          <th>Date</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Karthi</td>
          <td>First</td>
          <td>00012223</td>
          <td>INR 35,000</td>
          <td>INR 55,000</td>
          <td>08-Dec, 2021</td>
          <td className='eye-icon'><img src={koz} alt="" /></td>
        </tr>
        <tr>
          <td>Karthi</td>
          <td>First</td>
          <td>00012223</td>
          <td>INR 35,000</td>
          <td>INR 55,000</td>
          <td>08-Dec, 2021</td>
          <td className='eye-icon'><img src={koz} alt="" /></td>
        </tr>
        <tr>
          <td>Karthi</td>
          <td>First</td>
          <td>00012223</td>
          <td>INR 35,000</td>
          <td>INR 55,000</td>
          <td>08-Dec, 2021</td>
          <td className='eye-icon'><img src={koz} alt="" /></td>
        </tr>
        <tr>
          <td>Karthi</td>
          <td>First</td>
          <td>00012223</td>
          <td>INR 35,000</td>
          <td>INR 55,000</td>
          <td>08-Dec, 2021</td>
          <td class="eye-icon"><img src={koz} alt="" /></td>
        </tr>
      </tbody>
    </table>
  </div>
    </div>
  )
}

export default Payment