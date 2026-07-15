

import React,{useEffect, useState} from 'react'
import { deleteEmployee, listEmployees } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom';
import './ListEmployeeComponent.css';
import { toast } from 'react-toastify';

const ListEmployeeComponents = () => {

    const [employees, setEmployees] = useState([]);

    const navigator=useNavigate();

    useEffect( () => {  
        getAllEmployees()
    },[])

    function getAllEmployees(){
        listEmployees().then((respone)=>{
            setEmployees(respone.data)
        }).catch( error =>{
            console.error(error);
        })
    }

    function addNewEmployee(){
        navigator("/add-employee")

    }

    function updateEmployee(id){
        navigator(`/edit-employee/${id}`)
    }

   function removeEmployee(id) {
    console.log(id);

    deleteEmployee(id)
        .then(() => {
            toast.success("Employee Deleted Successfully!");
            getAllEmployees();
        })
        .catch(error => {
            console.error(error);
            toast.error("Failed to delete employee!");
        });
    }
   
  return (
    <div className="container employee-container">

           <div className="d-flex justify-content-between align-items-center mb-4">

    <h2 className="text-primary fw-bold">
        Employee List
    </h2>

    <button
        className="btn btn-primary"
        onClick={addNewEmployee}
    >
        ➕ Add Employee
    </button>

</div>
    <h5 className="text-secondary mb-3">
    Total Employees : <span className="badge bg-success">{employees.length}</span>
    </h5>
    <table className="table table-hover table-bordered shadow">

        <thead className="table-primary">
            <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th width="220">Actions</th>
            </tr>
        </thead>

        <tbody>
            {employees.map((employee) => (
                <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.firstName}</td>
                    <td>{employee.lastName}</td>
                    <td>{employee.email}</td>

                    <td>
                        <div className="d-flex justify-content-center gap-2">

                            <button
                                className="btn btn-warning btn-sm"
                                onClick={() => updateEmployee(employee.id)}
                            >
                                Update
                            </button>

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => {
                                    if (window.confirm("Are you sure you want to delete this employee?")) {
                                    removeEmployee(employee.id);
                                }
                               }}
                            >
                                Delete
                            </button>

                        </div>
                    </td>
                </tr>
            ))}
        </tbody>

    </table>

</div>
  )
}

export default ListEmployeeComponents