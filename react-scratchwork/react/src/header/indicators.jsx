import {ChartNoAxesCombined} from 'lucide-react'
import { Button } from "@/components/ui/button";

function Indicators() {
return (
<Button variant="default" className="justify-start pl-1 h-6 w-20 text-slate-400 hover:bg-slate-700" >
<ChartNoAxesCombined size={20} />
<span className="text-[10px]">Indicators</span>
</Button>
)
}

export default Indicators;