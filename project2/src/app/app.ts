
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { EmployeeModel } from './model/Employee';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  employeeForm: FormGroup = new FormGroup({});
  employeeObj: EmployeeModel = new EmployeeModel();
  employeeList: EmployeeModel[] = [];

  constructor() {
    this.createForm();

    const oldData = localStorage.getItem("EmpData");

    if (oldData) {
      this.employeeList = JSON.parse(oldData);
    }
  }

  createForm() {
    this.employeeForm = new FormGroup({
      empId: new FormControl(this.employeeObj.empId),
      name: new FormControl(this.employeeObj.name),
      city: new FormControl(this.employeeObj.city),
      state: new FormControl(this.employeeObj.state),
      emailId: new FormControl(this.employeeObj.emailId),
      contactNo: new FormControl(this.employeeObj.contactNo),
      address: new FormControl(this.employeeObj.address),
      pincode: new FormControl(this.employeeObj.pincode),
    });
  }

  onsave() {
    let newId = 1;

    if (this.employeeList.length > 0) {
      newId = this.employeeList[0].empId + 1; // auto-increment
    }

    this.employeeForm.controls['empId'].setValue(newId);

    this.employeeList.unshift(this.employeeForm.value);

    localStorage.setItem("EmpData", JSON.stringify(this.employeeList));

    this.employeeObj = new EmployeeModel();
    this.createForm();

  }

  onedit(item: EmployeeModel) {
    this.employeeObj = item;
    this.createForm(); // load selected data into form
  }

  onupdate() {
    const id = this.employeeForm.controls['empId'].value;

    const record = this.employeeList.find(m => m.empId === id);

    if (record) {
      record.name = this.employeeForm.controls['name'].value;
      record.emailId = this.employeeForm.controls['emailId'].value;
      record.contactNo = this.employeeForm.controls['contactNo'].value;
      record.city = this.employeeForm.controls['city'].value;
      record.state = this.employeeForm.controls['state'].value;
      record.address = this.employeeForm.controls['address'].value;
      record.pincode = this.employeeForm.controls['pincode'].value;
    }

    localStorage.setItem("EmpData", JSON.stringify(this.employeeList));

    this.employeeObj = new EmployeeModel();
    this.createForm();
  }

  ondelete(id: number) {

    const isDelete = confirm("Are you sure you want to delete this record?");
    if (isDelete) {
      const index = this.employeeList.findIndex(m => m.empId === id);
      this.employeeList.splice(index, 1);

      localStorage.setItem("EmpData", JSON.stringify(this.employeeList));
    }
  }


}
