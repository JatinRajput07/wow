import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './pages/Dashboard';
import { Training } from './pages/Training';
import { Permissions } from './pages/Permissions';
import { Departments } from './pages/Departments';
import { Employees } from './pages/Employees';
import { AddEmployee } from './pages/AddEmployee';
import { EmployeeProfile } from './pages/EmployeeProfile';
import { EditProfile } from './pages/EditProfile';
import { WayOfWork } from './pages/WayOfWork';
import { MyWayOfWork } from './pages/MyWayOfWork';
import { MyTraining } from './pages/MyTraining';
import { AIHub } from './pages/AIHub';

import { Login } from './pages/auth/Login';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { CheckEmail } from './pages/auth/CheckEmail';
import { ResetPassword } from './pages/auth/ResetPassword';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes - No Sidebar/TopBar */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/check-email" element={<CheckEmail />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* App Routes - With Sidebar/TopBar */}
        <Route path="*" element={
          <div className="min-h-screen bg-surface">
            <Sidebar />
            <TopBar />
            <main className="ml-64 pt-16 min-h-screen p-8">
              <div className="max-w-7xl mx-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/departments" element={<Departments />} />
                  <Route path="/employees" element={<Employees />} />
                  <Route path="/employees/add" element={<AddEmployee />} />
                  <Route path="/employees/:id" element={<EmployeeProfile />} />
                  <Route path="/employees/:id/edit" element={<EditProfile />} />
                  <Route path="/way-of-work" element={<WayOfWork />} />
                  <Route path="/training" element={<Training />} />
                  <Route path="/permissions" element={<Permissions />} />
                  <Route path="/ai-hub" element={<AIHub />} />
                  
                  {/* Employee Portal Routes */}
                  <Route path="/portal/way-of-work" element={<MyWayOfWork />} />
                  <Route path="/portal/training" element={<MyTraining />} />
                  <Route path="/portal/profile" element={<EmployeeProfile />} />
                  <Route path="/portal/profile/edit" element={<EditProfile />} />

                  {/* Fallback routes for demo */}
                  <Route path="*" element={<Dashboard />} />
                </Routes>
              </div>
            </main>
          </div>
        } />
      </Routes>
    </Router>
  );
}
