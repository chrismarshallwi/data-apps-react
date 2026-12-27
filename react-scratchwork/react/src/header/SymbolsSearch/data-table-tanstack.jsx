import { useTable, tableFeatures, flexRender, columnVisibilityFeature } from "@tanstack/react-table"
import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from "@/components/ui/table" 

const features = tableFeatures({columnVisibilityFeature})

function DataTableTanstack({columns, data}) {

    const table = useTable({ features,columns,data})

    return (


    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((hg) => (
          <TableRow key={hg.id}>
            {hg.headers.map((h) => (
              <TableHead key={h.id}>
                {flexRender(h.column.columnDef.header, h.getContext())}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>

    //     <Table>
    //         <TableHeader>
    //             {table.getHeaderGroups().map((hg)=>(
    //                 <TableRow key={hg.id}>
    //                     {hg.headers.map((h) => (
    //                         <TableHead key = {h.id}>
    //                             {flexRender(h.column.columnDef.header, h.getContext())}
    //                         </TableHead>
    //                     ))}
    //                 </TableRow>
    //             ))}
    //         </TableHeader>


    //         <TableBody>

    //         </TableBody>
    //     </Table>
     )
}

export default DataTableTanstack;