import { Search } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

function DialogBoxSearchBar({textSearchResult, onTextSearchResultChange}) {

    return (
        <div className="grid grid-cols-8">
        <div className="col-span-8">
        <InputGroup 
            value={textSearchResult} 
            onChange={(event) => onTextSearchResultChange(event.target.value)} 
            className="h-6">
        <InputGroupInput className=" py-0 text-[10px] placeholder:text-[10px] pb-1 text-slate-300 leading-none max-md:pt-px" placeholder="Search..." />
        <InputGroupAddon className="flex items-center">
            <Search className="h-3 w-3"/>
        </InputGroupAddon>

        

        </InputGroup>
        </div>
        </div>
    )
}

export default DialogBoxSearchBar;
