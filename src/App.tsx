import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { LayoutSecure, DashboardPage, NotFoundPage } from "@app/pages";

function AuthPage() {
  return <div>Page Auth</div>;
}


function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      <Routes>

        <Route path="/auth" element={<AuthPage />} />

        <Route path="/" element={<LayoutSecure />}>
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;