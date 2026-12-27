import './App.css';
import 'devextreme/dist/css/dx.fluent-next.blue.light.compact.css';
import DataGrid, { Column, MasterDetail } from 'devextreme-react/data-grid';
import DetailGrid from './DetailGrid.tsx';
import { employees } from './data.ts';

function App(): JSX.Element {
  return (
    <div className="main">
      <DataGrid dataSource={employees} keyExpr="ID" showBorders={true}>
        <Column dataField="FirstName" />
        <Column dataField="LastName" />
        <Column dataField="Position" />
        <Column dataField="State" />
        <Column dataField="BirthDate" />
        <MasterDetail enabled={true} component={DetailGrid} />
      </DataGrid>
    </div>
  );
}

export default App;
