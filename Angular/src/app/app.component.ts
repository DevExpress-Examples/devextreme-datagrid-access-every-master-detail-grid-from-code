import { Component } from '@angular/core';
import { DxButtonModule, DxDataGridModule, type DxDataGridComponent } from 'devextreme-angular';
import { employees, tasks } from './data';

@Component({
    selector: 'app-root',
    imports: [DxButtonModule, DxDataGridModule],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  readonly employees = employees;

  readonly tasksByEmployee = new Map(
    employees.map(({ ID }) => [ID, tasks.filter((task) => task.EmployeeID === ID)]),
  );

  focusFirstRow(detailGrid: DxDataGridComponent): void {
    detailGrid.instance.option('focusedRowIndex', 0);
  }
}
