import {useTable, tableFeatures, columnVisibilityFeature, rowSelectionFeature, flexRender} from "@tanstack/react-table"
import { TableHeader, TableRow, TableHead, TableBody, TableCell, Table } from "@/components/ui/table"
const features = tableFeatures({columnVisibilityFeature,rowSelectionFeature})

function Strategy({columns, data}) {

    const table = useTable({features, columns, data})


    return(

        <Table className="text-white">
            <TableHeader>
                {table.getHeaderGroups().map((hg)=> 
                    <TableRow key={hg.id}>
                        {hg.headers.map((h) => (
                            <TableHead key={h.id} className="text-white"> 
                                {flexRender(h.column.columnDef.header, h.getContext())}
                            </TableHead>))}
                    </TableRow>)}
            </TableHeader> 

            <TableBody>
                {table.getRowModel().rows.map((row)=>(
                    <TableRow key = {row.id}  >
                        {row.getVisibleCells().map((cell) => (
                            <TableCell key={cell.id} className="text-white">
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>            

    )
}

export default Strategy;