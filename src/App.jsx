import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Banner from "./components/Banner/Banner"
import Form from "./components/Form/Form";
import Course from "./pages/Course/Course";
import Students from "./pages/Students/Students";
import Payment from "./pages/Payment/Payment";
import Report from "./pages/Report/Report";
import Settings from "./pages/Settings/Settings";
import Create from "./Create";
import Update from "./Update";

function App() {
  const [isSigned, setIsSigned] = useState(false);

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/Banner" element={<Banner />} />
        <Route path="/Form" element={<Form isSigned={isSigned} setIsSigned={setIsSigned} />} />
        <Route path="/Course" element={<Course />} />
        <Route path="/Payment" element={<Payment />} />
        <Route path="/Students" element={<Students />} />
        <Route path="/Report" element={<Report />} />
        <Route path="/Settings" element={<Settings />} />
        <Route path="/Create" element={<Create />} />
        <Route path="/Update" element={<Update />} />
      </Routes>
    </div>
  );
}

export default App;
