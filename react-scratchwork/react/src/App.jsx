import { useState } from 'react'
import Header from './header/header.jsx';
import Body from './body.jsx'
// import DataTableTanstack from './header/SymbolsSearch/data-table-tanstack.jsx'
// import columns from './header/SymbolsSearch/columns.jsx'
// import data from './header/SymbolsSearch/data.jsx'

// import Strategy from './table/strategy.jsx'
// import strategyColumns from './table/strategy_columns.jsx';
// import strategyData from './table/strategy_data.jsx'


function App() {

  const [textSearchInput, setTextSearchInput] = useState(""); //For text input
  const [bubbleFilterInput, setBubbleFilterInput] = useState("All"); //For bubble Filters

  const [selectedLayout, setSelectedLayout] = useState("single");

  return (
    <div className='flex h-screen w-screen flex-col bg-slate-950 text-slate-100 overflow-hidden'>
      <Header 
        selectedLayout={selectedLayout}
        setSelectedLayout={setSelectedLayout}
        />

      <main className="flex-1 overflow-auto p-4">
        <Body 
        textSearchInput={textSearchInput}
        setTextSearchInput={setTextSearchInput}

        bubbleFilterInput={bubbleFilterInput}
        setBubbleFilterInput={setBubbleFilterInput}

        selectedLayout={selectedLayout}
        />
         {/* <DataTableTanstack columns={columns} data={data}/>  */}

         {/* <Strategy columns={strategyColumns} data = {strategyData}/> */}
      </main>
    </div>

  )
}
export default App;
