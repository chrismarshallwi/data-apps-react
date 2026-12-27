import GridViewComboBox from './grid_view.jsx';
import Indicators from './indicators.jsx';


function Header({
    selectedLayout,
    setSelectedLayout,
}) {
    return (
<header className="flex h-8 w-full items-center border-b border-slate-800 bg-black px-4 text-sm select-none">

  <div className="flex items-center gap-0">
    <GridViewComboBox 
        selectedLayout={selectedLayout}
        setSelectedLayout={setSelectedLayout}
        />
    <div className="h-4 w-0 shrink-0 border-l border-gray-600" />
  </div>

  <div>
    <Indicators/>
  </div>

</header>
    );
}

export default Header;