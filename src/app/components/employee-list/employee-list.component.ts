import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
    selector: 'app-employee-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './employee-list.component.html',
    styleUrl: './employee-list.component.css' // Note: This line had a typo in previous version (styleUrl -> styleUrls or styleUrl in new angular) -- Angular 17+ uses styleUrl (singular)
})
export class EmployeeListComponent implements OnInit {
    employees: Employee[] = [];

    // Consistent colors for avatars based on name
    private colors = [
        'linear-gradient(135deg, #FF6B6B 0%, #EE5253 100%)',
        'linear-gradient(135deg, #4834D4 0%, #686DE0 100%)',
        'linear-gradient(135deg, #6AB04C 0%, #BADC58 100%)',
        'linear-gradient(135deg, #F0932B 0%, #FFBE76 100%)',
        'linear-gradient(135deg, #22A6B3 0%, #7ED6DF 100%)',
    ];

    constructor(
        private employeeService: EmployeeService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {
        this.loadEmployees();
    }

    loadEmployees(): void {
        this.employeeService.getAllEmployees().subscribe({
            next: (data) => {
                this.employees = data;
                this.cdr.detectChanges();
            },
            error: (e) => console.error('API Error:', e)
        });
    }

    deleteEmployee(id: number): void {
        if (confirm('Are you sure you want to remove this member?')) {
            this.employeeService.deleteEmployee(id).subscribe({
                next: () => {
                    this.loadEmployees();
                },
                error: (e) => console.error(e)
            });
        }
    }

    getInitials(first: string, last: string): string {
        return (first.charAt(0) + last.charAt(0)).toUpperCase();
    }

    getAvatarColor(name: string): string {
        let hash = 0;
        for (let i = 0; i < name.length; i++) {
            hash = name.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % this.colors.length;
        return this.colors[index];
    }
}
