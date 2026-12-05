import { useMemo, useRef } from 'react';
import {
  ColumnDirective, ColumnsDirective, ExcelExport, Filter, GridComponent, Inject, Sort, Toolbar, VirtualScroll,
} from '@syncfusion/ej2-react-grids';
import { generateAssetHistory } from '../fixtures/assetHistory';

export const ASSET_HISTORY_COLUMNS = [
  { field: 'id', headerText: 'ID', type: 'number', width: 90, textAlign: 'Right' },
  { field: 'assetTag', headerText: 'Asset tag', type: 'string', width: 120 },
  { field: 'assetName', headerText: 'Asset', type: 'string', width: 200 },
  { field: 'action', headerText: 'Action', type: 'string', width: 120 },
  { field: 'performedBy', headerText: 'Performed by', type: 'string', width: 140 },
  { field: 'location', headerText: 'Location', type: 'string', width: 120 },
  { field: 'status', headerText: 'Status', type: 'string', width: 110 },
  { field: 'date', headerText: 'Date', type: 'datetime', format: 'yyyy-MM-dd HH:mm', width: 170 },
  { field: 'cost', headerText: 'Cost', type: 'number', format: 'N2', width: 110, textAlign: 'Right' },
] as const;

export default function AssetHistory() {
  const grid = useRef<GridComponent>(null);
  const data = useMemo(() => generateAssetHistory(), []);

  return (
    <main style={{ padding: 16, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Asset history</h1>
      <button type="button" className="e-btn e-primary" style={{ marginBottom: 12 }}
        onClick={() => grid.current?.excelExport()}>
        Export to Excel
      </button>
      <GridComponent ref={grid} dataSource={data} height={560} rowHeight={32}
        enableVirtualization allowSorting allowFiltering allowExcelExport
        filterSettings={{ type: 'FilterBar', mode: 'Immediate' }}
        enableHover={false}>
        <ColumnsDirective>
          {ASSET_HISTORY_COLUMNS.map((c) => <ColumnDirective key={c.field} {...c} />)}
        </ColumnsDirective>
        <Inject services={[VirtualScroll, Sort, Filter, ExcelExport, Toolbar]} />
      </GridComponent>
    </main>
  );
}
