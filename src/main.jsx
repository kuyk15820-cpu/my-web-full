import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Import หน้า Component ทั้งหมด
import App from './App.jsx'
import GetUdid from './GetUdid.jsx'
import UdidInfo from './UdidInfo.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* หน้าหลัก Store */}
        <Route path="/" element={<App />} />

        {/* หน้า Get UDID Tool */}
        <Route path="/get-udid" element={<GetUdid />} />

        {/* หน้า UDID Info */}
        <Route path="/udid-info" element={<UdidInfo />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
