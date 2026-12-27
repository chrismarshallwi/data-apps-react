import { useState } from 'react'
import { Button } from "@/components/ui/button";
import {Search} from 'lucide-react'
import stocks from './SymbolsSearch/data.jsx'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import DialogBoxDataTable from './SymbolsSearch/dialog_box_data_table.jsx'
import DialogBoxSearchBar from './SymbolsSearch/dialog_box_search_bar.jsx'
import DialogBoxBubbleFilters from './SymbolsSearch/dialog_box_bubble_filters.jsx';

function SearchBar({
    textSearchInput,
    setTextSearchInput,
    bubbleFilterInput,
    setBubbleFilterInput,
    onSubmitStock,

}) {
    const [rowSelection, setRowSelection] = useState({})
    const [isOpen, setIsOpen] = useState(false)
    const selectedStock = stocks.find((stock) => rowSelection[stock.symbol]) ?? null

    function handleSubmit() {
        if (!selectedStock) return
        onSubmitStock(selectedStock)
        setIsOpen(false)
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <form >
            <DialogTrigger className="bg-gray-800" render={<Button variant="default" className="justify-start pl-1 h-6 w-18 text-slate-400 hover:bg-slate-700" >
                <Search size={20} /><span className="text-[10px]">Search</span>
            </Button>}/>
            <DialogContent className="sm:max-w-lg  bg-slate-900 ">
            <DialogHeader className="text-slate-300">
                <DialogTitle className="text-slate-300">Symbol search</DialogTitle>
            </DialogHeader>
            <FieldGroup>

                <Field>
                    <DialogBoxSearchBar 
                        textSearchResult={textSearchInput} 
                        onTextSearchResultChange={setTextSearchInput}
                    />
                </Field>

                <Field>
                    <DialogBoxBubbleFilters 
                        bubbleFilterSelected={bubbleFilterInput} 
                        onBubbleFilterClickChange={setBubbleFilterInput}
                    />
                </Field>

                <Field>
                    <DialogBoxDataTable 
                        bubbleFilterSelected ={bubbleFilterInput} 
                        searchBarInput={textSearchInput} 
                        rowSelection={rowSelection}
                        onRowSelectionChange={setRowSelection}
                    /> 
                </Field>

            </FieldGroup>

            <FieldGroup>
                <hr className='bg-gray-300'></hr>
            </FieldGroup>

            <FieldGroup className="flex-row gap-0 justify-end">

                <Button variant="default" className="justify-center rounded-sm pl-1 h-6 w-18 bg-gray-300 text-slate-900 hover:bg-gray-500 hover:text-slate-900" >

                <span className="text-[10px]">Cancel</span>
            </Button>


                <Button type="button" disabled={!selectedStock} onClick={handleSubmit} variant="default" className="justify-center rounded-sm pl-1 h-6 w-18 bg-red-800 text-slate-300 hover:bg-gray-300 hover:text-slate-900" >

                <span className="text-[10px]">Submit</span>
            </Button>
            </FieldGroup>

            
            </DialogContent>
        </form>
        </Dialog>
    )
}

export default SearchBar;


