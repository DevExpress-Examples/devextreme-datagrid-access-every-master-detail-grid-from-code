import React, { useCallback, useMemo, useRef } from 'react';
import Button from 'devextreme-react/button';
import DataGrid, { Column, type DataGridRef, type DataGridTypes } from 'devextreme-react/data-grid';
import { tasks } from './data.ts';

function DetailGrid({ data }: { data: DataGridTypes.MasterDetailTemplateData }): JSX.Element {
  const dataGridRef = useRef<DataGridRef>(null);
  const employeeTasks = useMemo(() => tasks.filter((task) => task.EmployeeID === data.key), [data.key]);

  const focusFirstRow = useCallback(() => {
    dataGridRef.current?.instance().option('focusedRowIndex', 0);
  }, []);

  return (
    <React.Fragment>
      <Button className="focus-button" text="Focus row" onClick={focusFirstRow} />
      <DataGrid ref={dataGridRef} dataSource={employeeTasks} keyExpr="ID" focusedRowEnabled={true} showBorders={true}>
        <Column dataField="Subject" />
        <Column dataField="StartDate" />
        <Column dataField="DueDate" />
        <Column dataField="Priority" />
      </DataGrid>
    </React.Fragment>
  );
}

export default DetailGrid;
