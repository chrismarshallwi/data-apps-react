import { useState } from "react"
// import stocks from "./header/SymbolsSearch/data.jsx"
import SearchBar from "./header/search_bar.jsx"
// import assetPrice from "./header/SymbolsSearch/data_stock_price.jsx"
import LineChart from "./header/Visuals/LineChart.jsx"

const layouts = {
    single: {
        className: "grid-cols-1 grid-rows-1",
        panels: 1
    },
    "rows-double": {
        className: "grid-cols-1 grid-rows-2",
        panels: 2
    },
    "columns-double": {
        className: "grid-cols-2 grid-rows-1",
        panels: 2
    },
    "rows-triple": {
        className: "grid-cols-1 grid-rows-3",
        panels: 3
    },
    quad: {
        className: "grid-cols-2 grid-rows-2",
        panels: 4
    }
}

function GridPanel() {
    const [textSearchInput, setTextSearchInput] = useState("");
    const [bubbleFilterInput, setBubbleFilterInput] = useState("All");
    const [selectedStock, setSelectedStock] = useState(null)
    // const query = textSearchInput.trim().toLowerCase();

    // const filteredStocks = stocks.filter((stock) => {
    //     const matchesCategory =
    //         bubbleFilterInput === "All" ||
    //         stock.type.toLowerCase() === bubbleFilterInput.toLowerCase();
            
    //     const matchesSearch =
    //         stock.symbol.toLowerCase().includes(query) ||
    //         stock.type.toLowerCase().includes(query);

    //     return matchesCategory && matchesSearch;
    // });

    return (
        <div className="min-h-0 min-w-0 rounded-md border border-slate-700 bg-slate-800">
            <div className="p-3 text-sm text-slate-400">
                <SearchBar
                    textSearchInput={textSearchInput}
                    setTextSearchInput={setTextSearchInput}
                    bubbleFilterInput={bubbleFilterInput}
                    setBubbleFilterInput={setBubbleFilterInput}
                    onSubmitStock={setSelectedStock}
                />                
            </div>

            {selectedStock && ( <LineChart symbol={selectedStock.symbol}/> )}
             

        </div>
    );
}

function Body({ selectedLayout }) {
    const currentLayout = layouts[selectedLayout];

    return (
<>
        <div className={`grid h-full w-full min-h-0 gap-4 ${currentLayout.className}`}>
            {Array.from({ length: currentLayout.panels }).map((_, index) => (
                <GridPanel key={index} />
                
            ))}
        </div>


</>
    );
}

export default Body;