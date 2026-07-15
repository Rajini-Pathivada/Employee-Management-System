import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import FooterComponent from './components/FooterComponent';
import HeaderComponent from './components/HeaderComponent';
import ListEmployeeComponents from './components/ListEmployeeComponents';
import EmployeeComponent from './components/EmployeeComponent';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function App() {
  return (

    
    <BrowserRouter>
      <HeaderComponent />

      <Routes>
        {/* http://localhost:3000 */}
        <Route path="/" element={<ListEmployeeComponents />} />

        {/* http://localhost:3000/employees */}
        <Route path="/employees" element={<ListEmployeeComponents />} />

        {/* http://localhost:3000/add-employee */}
        <Route path="/add-employee" element={<EmployeeComponent />} />

        {/* http://localhost:3000/edit-employee */}
        <Route path="/edit-employee/:id" element={<EmployeeComponent />} />
      </Routes>

      <FooterComponent />

      <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
      />
    </BrowserRouter>
  );
}

export default App;