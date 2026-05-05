# Data Table Generator - 数据表格生成器

功能强大的数据表格生成工具，支持排序、分页、筛选、行选择、虚拟滚动、Excel 导出等功能，集成 TanStack Table、AG Grid、Vue Table 等主流表格库。

## 核心能力

- **排序功能**：单列/多列排序
- **分页**：前端/后端分页
- **筛选**：列筛选、全文搜索
- **行操作**：选择、编辑、删除
- **虚拟滚动**：大数据量渲染优化
- **Excel 导出**：CSV/Excel 格式导出
- **固定列/表头**：表头固定、列冻结
- **可编辑单元格**：行内编辑模式

## 使用方式

```
/data-table-generator [选项]

选项：
  --framework    框架：react|vue
  --library      表格库：tanstack|ag-grid|vue-table
  --table-name   表格名称
  --columns      列定义（JSON）
  --features     启用的功能
  --typescript   使用 TypeScript
  --dir          输出目录
```

## 参数说明

| 参数 | 类型 | 必填 | 默认值 | 说明 |
|------|------|------|--------|------|
| framework | string | 是 | - | 目标框架 |
| library | string | 是 | - | 表格库 |
| tableName | string | 是 | - | 表格名称 |
| columns | Column[] | 是 | - | 列定义数组 |
| features | Feature[] | 否 | ['sort', 'filter'] | 启用的功能 |
| pagination | boolean | 否 | true | 启用分页 |
| selection | boolean | 否 | false | 启用行选择 |
| typescript | boolean | 否 | true | 使用 TypeScript |
| dir | string | 否 | ./tables | 输出目录 |

## 列定义

```typescript
interface Column<T = any> {
  id: string;           // 列标识
  accessor: keyof T;    // 数据路径
  header: string;       // 表头文本
  type?: ColumnType;    // 列类型
  sortable?: boolean;   // 可排序
  filterable?: boolean; // 可筛选
  editable?: boolean;   // 可编辑
  width?: number;       // 列宽
  minWidth?: number;    // 最小宽度
  align?: 'left' | 'center' | 'right'; // 对齐方式
  format?: (value: any, row: T) => ReactNode; // 格式化函数
  render?: (value: any, row: T) => ReactNode; // 自定义渲染
}

type ColumnType = 
  | 'text'
  | 'number'
  | 'date'
  | 'datetime'
  | 'boolean'
  | 'select'
  | 'image'
  | 'currency'
  | 'percentage'
  | 'actions';  // 操作列
```

## TanStack Table 示例 (React)

```tsx
// tables/UserTable.tsx
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  status: 'active' | 'inactive';
  createdAt: Date;
}

const columnHelper = createColumnHelper<User>();

const columns = [
  columnHelper.accessor('name', {
    header: '姓名',
    cell: (info) => info.getValue(),
    enableSorting: true,
  }),
  columnHelper.accessor('email', {
    header: '邮箱',
    enableSorting: true,
    enableFiltering: true,
  }),
  columnHelper.accessor('role', {
    header: '角色',
    cell: (info) => {
      const role = info.getValue();
      return <Badge variant={role}>{role}</Badge>;
    },
    filterFn: 'equals',
  }),
  columnHelper.accessor('status', {
    header: '状态',
    cell: (info) => (
      <StatusDot active={info.getValue() === 'active'} />
    ),
  }),
  columnHelper.accessor('createdAt', {
    header: '创建时间',
    cell: (info) => format(info.getValue(), 'yyyy-MM-dd'),
    enableSorting: true,
  }),
  columnHelper.display({
    id: 'actions',
    header: '操作',
    cell: (props) => (
      <ActionMenu
        onEdit={() => handleEdit(props.row.original)}
        onDelete={() => handleDelete(props.row.original.id)}
      />
    ),
  }),
];

export function UserTable({ data }: { data: User[] }) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter, rowSelection },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: true,
  });

  return (
    <div className="table-container">
      {/* 工具栏 */}
      <div className="table-toolbar">
        <Input
          placeholder="搜索..."
          value={globalFilter ?? ''}
          onChange={(e) => setGlobalFilter(e.target.value)}
        />
        <ExportButton data={table.getSelectedRowModel().rows} />
        <DeleteSelectedButton
          selectedIds={table.getSelectedRowModel().rows.map(r => r.original.id)}
        />
      </div>

      {/* 表格 */}
      <table className="data-table">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  className={header.column.getCanSort() ? 'sortable' : ''}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  {{ asc: ' ▲', desc: ' ▼' }[header.column.getIsSorted() as string] ?? null}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* 分页 */}
      <TablePagination table={table} />
    </div>
  );
}
```

## AG Grid 示例

```tsx
// tables/ProductTable.tsx
import { AgGridReact } from 'ag-grid-react';
import { ColDef, GridReadyEvent } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';

const columnDefs: ColDef[] = [
  { field: 'id', headerName: 'ID', width: 90, checkboxSelection: true },
  { field: 'name', headerName: '产品名称', sortable: true, filter: true },
  { field: 'price', headerName: '价格', type: 'numberColumn', valueFormatter: (p) => `¥${p.value}` },
  { field: 'stock', headerName: '库存', type: 'numberColumn', editable: true },
  { 
    field: 'category', 
    headerName: '分类', 
    cellEditor: 'agSelectCellEditor',
    cellEditorParams: { values: ['电子产品', '服装', '食品'] },
  },
  {
    headerName: '操作',
    cellRenderer: ActionCellRenderer,
    pinned: 'right',
  },
];

const defaultColDef = {
  resizable: true,
  sortable: true,
  filter: true,
};

export function ProductTable({ rowData }: { rowData: Product[] }) {
  const onGridReady = (params: GridReadyEvent) => {
    params.api.sizeColumnsToFit();
  };

  return (
    <div className="ag-theme-alpine" style={{ height: 600, width: '100%' }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        onGridReady={onGridReady}
        rowSelection="multiple"
        pagination={true}
        paginationPageSize={20}
        animateRows={true}
      />
    </div>
  );
}
```

## 虚拟滚动

```tsx
// 虚拟滚动配置 (TanStack Table)
const table = useReactTable({
  data,
  columns,
  state: { pagination },
  onPaginationChange: setPagination,
  getCoreRowModel: getCoreRowModel(),
  getRowId: (row) => row.id,
  // 虚拟滚动
  options: {
    renderRow: virtualizer.RenderRow,
    overscan: 10, // 预渲染行数
  },
});
```

## Excel 导出

```typescript
import { exportToCsv, exportToExcel } from '@/utils/export';

// CSV 导出
export function handleExportCsv(data: User[]) {
  const headers = ['ID', '姓名', '邮箱', '角色'];
  const rows = data.map((u) => [u.id, u.name, u.email, u.role]);
  exportToCsv(headers, rows, 'user-list.csv');
}

// Excel 导出
export function handleExportExcel(data: User[]) {
  exportToExcel({
    filename: 'user-list',
    sheets: [{
      name: 'Users',
      data: data,
      columns: [
        { header: 'ID', key: 'id' },
        { header: '姓名', key: 'name' },
        { header: '邮箱', key: 'email' },
      ],
    }],
  });
}
```

## 目录结构

```
tables/
├── UserTable/
│   ├── UserTable.tsx
│   ├── columns.ts
│   ├── hooks.ts
│   └── index.ts
├── ProductTable/
│   └── ...
└── utils/
    └── export.ts
```
