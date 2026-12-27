import {
  useTable, flexRender,
  FlexRender
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHeader,

  TableHead,
} from "@/components/ui/table"

import DataTableFeatures from './data-table-features.js'

function DataTable({ columns, data, rowSelection, onRowSelectionChange }) {
    const table = useTable({
    features: DataTableFeatures,
    data,
    columns,
    getRowId: (row) => row.symbol,
    state: { rowSelection },
    onRowSelectionChange,
    enableMultiRowSelection: false,
    })

  return (
    <div className="overflow-hidden rounded-md border">
      <Table className="text-slate-300 text-[9px]">


         <TableHeader>
          {table.getHeaderGroups().map((hg) =>
            <TableRow key={hg.id}>
              {hg.headers.map((h)=>(
                <TableHead key={h.id} className="text-white">
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </TableHead>
              ))}

            </TableRow>)}
        </TableHeader> 

        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
                onClick={row.getToggleSelectedHandler()}
                className="cursor-pointer"
                
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) 
          : (
            <TableRow>
            </TableRow>
          )
          }
        </TableBody>
      </Table>
    </div>
  )
}


export default DataTable;
