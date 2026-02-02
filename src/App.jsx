// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import PublicDashboard from "./pages/PublicDashboard";
// import Login from "./pages/Login";
// import GovtAdmin from "./pages/GovtAdmin";
// import HospitalAdmin from "./pages/HospitalAdmin";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<PublicDashboard />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/govt-admin" element={<GovtAdmin />} />
//         <Route path="/hospital-admin" element={<HospitalAdmin />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import PublicDashboard from "./pages/PublicDashboard";
import Login from "./pages/Login";
import GovtAdmin from "./pages/GovtAdmin";
import HospitalAdmin from "./pages/HospitalAdmin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/*  Default: Public */}
        <Route path="/" element={<PublicDashboard />} />

        {/* Auth / Admin */}
        <Route path="/login" element={<Login />} />
        <Route path="/govt-admin" element={<GovtAdmin />} />
        <Route path="/hospital-admin" element={<HospitalAdmin />} />

        {/*  Fallback → Public */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}