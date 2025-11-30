import { Link } from "react-router-dom";
import "./Header.css";

import img from "../../assets/pexels-photo-2379004 1.png";
import h from "../../assets/home-lg-alt 1.png";
import c from "../../assets/Vector (3).png";
import sign from "../../assets/Vector (4).png";
import p from "../../assets/Vector (5).png";
import r from "../../assets/file-chart-line 1.png";
import set from "../../assets/Vector (6).png";
import stu from "../../assets/sign-out-alt 1.png";

const Header = () => {
  return (
    <div className="katta-container">
      <h3 className="heading-three">CRUD OPERATIONS</h3>

      <div className="img-wrap">
        <img src={img} alt="Admin" className="imgni-uzi" />
      </div>

      <h4 className="heading-four">Karthi Madesh</h4>
      <h5 className="heading-five">Admin</h5>

      <div className="zam-container">
        <div className="keyingi-container">
          <Link className="wraps" to="/Banner">
            <img src={h} alt="Home" />
            <h6 className="heading-olti">Home</h6>
          </Link>

          <Link className="wraps" to="/Course">
            <img src={c} alt="Course" />
            <h6 className="heading-olti">Course</h6>
          </Link>

          <Link className="wraps" to="/Students">
            <img src={set} alt="Students" />
            <h6 className="heading-olti">Students</h6>
          </Link>

          <Link className="wraps" to="/Payment">
            <img src={p} alt="Payment" />
            <h6 className="heading-olti">Payment</h6>
          </Link>

          <Link className="wraps" to="/Report">
            <img src={r} alt="Report" />
            <h6 className="heading-olti">Report</h6>
          </Link>

          <Link className="wraps" to="/Settings">
            <img src={stu} alt="Settings" />
            <h6 className="heading-olti">Settings</h6>
          </Link>
        </div>

        <div className="logout-wrap">
          <Link to="Form">
            <div className="logout-sarlavha-wrap">
              <h6 className="logout-heading-olti">Logout</h6>
            </div>
            <div className="logout-img-wrap">
              <img src={sign} alt="Logout" />
            </div>
          </Link>
        </div>
      </div>
      
      
    </div>
  );
};

export default Header;