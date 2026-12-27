// import { createColumnHelper } from "@tanstack/react-table" 

import { Checkbox } from "@base-ui/react";


// const columnHelper = createColumnHelper()

// const columns = [
//     columnHelper.accessor("symbol", {header:"Symbol"}),
//     columnHelper.accessor("description", {header:"Company Description"}),
//     columnHelper.accessor("index", {header:"Index"}),
//     columnHelper.accessor("type", {header:"Type"}),
// ]

// export default columns;


const columns = [
    {accessorKey: "symbol", header: "Symbol" },
    {accessorKey: "description", header: "Description"},
    {accessorKey: "index", header: "Index"},
    {accessorKey: "type", header: "Type"},
    {
        accessorKey: "select",
        cell: ({row}) => (
            <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={row.getToggleSelectedHandler()}
            />
        )
    }
]

export default columns;


