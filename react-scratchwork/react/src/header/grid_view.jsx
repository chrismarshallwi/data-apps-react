import {
    Square //option for 1 graph
    ,Rows2 //option for 2 graph
    ,Columns2 //option for 2 graph
    ,Rows3 //option for 3 graph
    ,Grid2x2
    ,Grid3x2
    ,PanelsTopLeft
    } from 'lucide-react'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectSeparator,
} from "@/components/ui/select"

const singleLayout = [
    {label: <Square size={16}/>, value: "single"}
]
const doubleLayout = [
    {label: <Rows2 size={16}/>, value: "rows-double"},
    {label: <Columns2 size={16}/>, value:"columns-double"}
]
const tripleLayout = [
    {label: <Rows3 size={16}/>, value:"rows-triple"}
]
const quadLayout = [
    {label:<Grid2x2 size={16}/>, value:"quad"}
]

const tripleColumnDoubleRowLayout = [
  {label:<Grid3x2 size = {16} />, value:"triple-column-double-row"}

]
const layoutIcons = {
    single: <Square size={16} />,
    "rows-double": <Rows2 size={16} />,
    "columns-double": <Columns2 size={16} />,
    "rows-triple": <Rows3 size={16} />,
    quad: <Grid2x2 size={16} />,
    "triple-column-double-row": <Grid3x2 size={16}/>
}

function GridViewComboBox({selectedLayout, setSelectedLayout}) {

return (
    <Select     
        value={selectedLayout}
        onValueChange={setSelectedLayout}
        >
            
      <SelectTrigger className="!h-6 !min-h-0 w-6 shrink-0 self-center
             rounded-sm border-0 bg-black px-1
             text-slate-400 hover:bg-slate-700 [&>svg]:hidden">


        <span className="flex items-center justify-center">
        {layoutIcons[selectedLayout]}
        </span>
      </SelectTrigger>


      <SelectContent className = "text-white">

        <SelectGroup className="bg-gray-800">
          <SelectLabel className= "text-white">Single-Layout</SelectLabel>
          {singleLayout.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>

        <SelectSeparator className="bg-gray-600 h-px my-0"/>

        <SelectGroup className="bg-gray-800">
          <SelectLabel className= "text-white">Double Layouts</SelectLabel>
          {doubleLayout.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>

        <SelectSeparator className="bg-gray-600 h-px my-0"/>

        <SelectGroup className="bg-gray-800">
          <SelectLabel className= "text-white">Triple Layouts</SelectLabel>
          {tripleLayout.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>

        <SelectSeparator className="bg-gray-600 h-px my-0"/>

        <SelectGroup className="bg-gray-800">
          <SelectLabel className= "text-white">Multi Layouts</SelectLabel>
          {quadLayout.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>

        <SelectSeparator className="bg-gray-600 h-px my-0"/>

        <SelectGroup className="bg-gray-800">
          <SelectLabel className= "text-white">Multi Layouts</SelectLabel>
          {tripleColumnDoubleRowLayout.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>

      </SelectContent>
    </Select>
  )
    
        
}

export default GridViewComboBox;





