import stocks from "./data.jsx"
import { Checkbox } from "@base-ui/react/checkbox"
import { Check } from "lucide-react"
import DataTable from './data-table.jsx'



function DialogBoxDataTable({ bubbleFilterSelected, searchBarInput, rowSelection, onRowSelectionChange }) {

    const columns = [
        {accessorKey: "symbol", header: "Symbol"},
        {accessorKey: "description", header: "Description"},
        {accessorKey: "index", header: "Index"},
        {accessorKey: "type", header: "Type"},
            {
                accessorKey: "select",
                cell: ({row}) => (
                    <Checkbox.Root
                    checked={row.getIsSelected()}
                    onCheckedChange={(checked) => row.toggleSelected(checked)}
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex size-4 items-center justify-center rounded border border-slate-400 text-white data-checked:bg-slate-700"
                    >
                        <Checkbox.Indicator>
                            <Check className="size-3" />
                        </Checkbox.Indicator>
                    </Checkbox.Root>
                )
            }
    ]

    const query = searchBarInput.trim().toLowerCase();

    const filteredStocks = stocks.filter((stock)=> {
        
        const matchesCategory = 
        bubbleFilterSelected === "All" ||
        stock.type.toLowerCase() === bubbleFilterSelected.toLowerCase()
        
        const matchesSearch = 
        stock.symbol.toLowerCase().includes(query) ||
        stock.type.toLowerCase().includes(query)

        return matchesCategory && matchesSearch
    })

    return(
        <>
        <div>
            <DataTable 
                columns={columns} 
                data={filteredStocks}
                rowSelection={rowSelection}
                onRowSelectionChange={onRowSelectionChange}
                
                />
        </div>
        </>

    );
}

export default DialogBoxDataTable; 
