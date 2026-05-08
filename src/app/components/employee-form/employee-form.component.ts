import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-employee-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './employee-form.component.html',
    styleUrl: './employee-form.component.css'
})
export class EmployeeFormComponent implements OnInit {
    employeeForm: FormGroup;
    isEditMode = false;
    employeeId?: number;

    constructor(
        private fb: FormBuilder,
        private employeeService: EmployeeService,
        private route: ActivatedRoute,
        private router: Router
    ) {
        this.employeeForm = this.fb.group({
            firstName: ['', Validators.required],
            lastName: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            department: ['', Validators.required]
        });
    }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.employeeId = +id;
            this.loadEmployee(this.employeeId);
        }
    }

    loadEmployee(id: number): void {
        this.employeeService.getEmployeeById(id).subscribe({
            next: (employee) => {
                this.employeeForm.patchValue(employee);
            },
            error: (e) => console.error(e)
        });
    }

    onSubmit(): void {
        if (this.employeeForm.valid) {
            const employee: Employee = this.employeeForm.value;
            if (this.isEditMode && this.employeeId) {
                this.employeeService.updateEmployee(this.employeeId, employee).subscribe({
                    next: () => {
                        this.router.navigate(['/']);
                    },
                    error: (e) => console.error(e)
                });
            } else {
                this.employeeService.createEmployee(employee).subscribe({
                    next: () => {
                        this.router.navigate(['/']);
                    },
                    error: (e) => console.error(e)
                });
            }
        }
    }
}
