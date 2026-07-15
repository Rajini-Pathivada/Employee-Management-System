package com.core.ems_backend.service;

import java.util.List;

import com.core.ems_backend.dto.EmployeeDto;

public interface EmployeeService {
	
	EmployeeDto creatEmployee(EmployeeDto employeeDto);
	
	EmployeeDto getEmployeeById(Long employeeId);
	
	List<EmployeeDto> getAllEmployees();
	
	EmployeeDto updateEmployee(Long employeeId,EmployeeDto employeeDto);
	
	void deleteEmployee(Long employeeId);

}

	
