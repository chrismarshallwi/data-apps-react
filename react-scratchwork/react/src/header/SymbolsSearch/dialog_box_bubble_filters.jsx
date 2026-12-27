import { Button } from "@/components/ui/button";
function DialogBoxBubbleFilters({bubbleFilterSelected, onBubbleFilterClickChange}) {
    return(
        <div className="justify-items-start ">
                            
            <Button onClick={() => {onBubbleFilterClickChange("All")}} variant="default" className="h-6 w-8 bg-gray-800 text-slate-300 hover:bg-gray-300 hover:text-slate-900">
            <span className="text-[10px]">All</span>
            </Button>

            <Button onClick ={() => {onBubbleFilterClickChange("Stocks")}} variant="default" className="h-6 w-14 bg-gray-800 text-slate-300 hover:bg-gray-300 hover:text-slate-900">
            <span className="text-[10px]">Stocks</span>
            </Button>

            <Button onClick = {()=> {onBubbleFilterClickChange("Bonds")}} variant="default" className="h-6 w-14 bg-gray-800 text-slate-300 hover:bg-gray-300 hover:text-slate-900">
            <span className="text-[10px]">Bonds</span>
            </Button>

            <Button onClick = {()=> {onBubbleFilterClickChange("Funds")}} variant="default" className="h-6 w-14 bg-gray-800 text-slate-300 hover:bg-gray-300 hover:text-slate-900">
            <span className="text-[10px]">Funds</span>
            </Button>

        </div>
    )
}

export default DialogBoxBubbleFilters;