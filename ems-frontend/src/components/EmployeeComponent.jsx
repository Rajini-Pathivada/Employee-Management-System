import React, { useEffect, useState } from 'react';
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';

import { toast } from 'react-toastify';

function EmployeeComponent() {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');

    const { id } = useParams();

    const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });

    const navigator = useNavigate();

    useEffect(() => {
        if (id) {
            getEmployee(id)
                .then((response) => {
                    setFirstName(response.data.firstName);
                    setLastName(response.data.lastName);
                    setEmail(response.data.email);
                })
                .catch((error) => {
                    console.error(error);
                });
        }
    }, [id]);

    function saveOrUpdateEmployee(e) {
        e.preventDefault();

        if (validateForm()) {

            const employee = { firstName, lastName, email };

            if (id) {
                updateEmployee(id, employee)
                    .then(() => {
                        toast.success("Employee Updated Successfully!");
                        navigator("/employees");
                    })
                    .catch((error) => {
                        console.error(error);
                    });
            } else {
                createEmployee(employee)
                    .then(() => {
                        toast.success("Employee Added Successfully!");
                        navigator("/employees");
                    })
                    .catch((error) => {
                        console.error(error);
                    });
            }
        }
    }

    function validateForm() {

        let valid = true;

        const errorCopy = { ...errors };

        if (firstName.trim()) {
            errorCopy.firstName = '';
        } else {
            errorCopy.firstName = 'First Name is required';
            valid = false;
        }

        if (lastName.trim()) {
            errorCopy.lastName = '';
        } else {
            errorCopy.lastName = 'Last Name is required';
            valid = false;
        }

        if (email.trim()) {
            errorCopy.email = '';
        } else {
            errorCopy.email = 'Email is required';
            valid = false;
        }

        setErrors(errorCopy);

        return valid;
    }

    function pageTitle() {
        return (
            <h3 className="text-center mb-0">
                {id ? 'Update Employee' : 'Add Employee'}
            </h3>
        );
    }

    return (
        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-lg-6 col-md-8">

                    <div className="card shadow-lg border-0 rounded-4">

                        <div className="card-header bg-primary text-white rounded-top-4">
                            {pageTitle()}
                        </div>

                        <div className="card-body p-4">

                            <form>

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        First Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter Employee First Name"
                                        name="firstName"
                                        value={firstName}
                                        className={`form-control rounded-3 ${errors.firstName ? 'is-invalid' : ''}`}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />

                                    {errors.firstName &&
                                        <div className="invalid-feedback">
                                            {errors.firstName}
                                        </div>
                                    }

                                </div>

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        Last Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter Employee Last Name"
                                        name="lastName"
                                        value={lastName}
                                        className={`form-control rounded-3 ${errors.lastName ? 'is-invalid' : ''}`}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />

                                    {errors.lastName &&
                                        <div className="invalid-feedback">
                                            {errors.lastName}
                                        </div>
                                    }

                                </div>

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="Enter Employee Email"
                                        name="email"
                                        value={email}
                                        className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />

                                    {errors.email &&
                                        <div className="invalid-feedback">
                                            {errors.email}
                                        </div>
                                    }

                                </div>

                                <div className="d-grid mt-4">

                                    <button
                                        className="btn btn-success btn-lg rounded-3"
                                        onClick={saveOrUpdateEmployee}
                                    >
                                        {id ? 'Update Employee' : 'Add Employee'}
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default EmployeeComponent;