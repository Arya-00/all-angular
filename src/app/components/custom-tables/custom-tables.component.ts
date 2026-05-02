import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

@Component({
    selector: 'custom-tables',
    imports: [MatTableModule, CommonModule],
    templateUrl: './custom-tables.component.html',
    styleUrl: './custom-tables.component.scss'
})
export class CustomTablesComponent {
    tableData = [
        { day: 'Monday', begin: '09:00', end: '10:30', topic: 'Project Planning' },
        { day: 'Monday', begin: '11:00', end: '12:00', topic: 'Code Review' },
        { day: 'Tuesday', begin: '10:00', end: '11:30', topic: 'API Integration' },
        { day: 'Tuesday', begin: '14:00', end: '15:00', topic: 'Client Meeting' },
        { day: 'Wednesday', begin: '09:30', end: '10:30', topic: 'UI Design Discussion' },
        { day: 'Wednesday', begin: '13:00', end: '14:30', topic: 'Database Optimization' },
        { day: 'Thursday', begin: '10:00', end: '11:00', topic: 'Bug Fixing' },
        { day: 'Thursday', begin: '15:00', end: '16:30', topic: 'Performance Review' },
        { day: 'Friday', begin: '09:00', end: '10:00', topic: 'Sprint Retrospective' },
        { day: 'Friday', begin: '11:30', end: '12:30', topic: 'Documentation Update' }
    ];
    topRow = ['dayT', 'activityT'];
    middleRow = ['dayM', 'scheduleM', 'topicM'];
    bottomRow = ['day', 'begin', 'end', 'topic'];
    example1 = new MatTableDataSource(this.tableData);
    @ViewChild(MatSort) sort!: MatSort;

    ngAfterViewInit() {
        this.example1.sort = this.sort;
    }
}
