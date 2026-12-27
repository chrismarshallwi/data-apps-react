import styles from './LineChartSp.module.css'
import React, { useState , createElement } from 'react';
import { LabelList, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Maximize2, Minimize2 } from 'lucide-react';
import assetPrice from '../SymbolsSearch/data_stock_price';

// const data = [
//   { name: 'Jan', Sales: 4000 , Expenses: 2400, Percent_YoY: 0.11},
//   { name: 'Feb', Sales: 3000 , Expenses: 1800, Percent_YoY: 0.11},
//   { name: 'Mar', Sales: 2000 , Expenses: 1200, Percent_YoY: 0.09},
//   { name: 'Apr', Sales: 2780 , Expenses: 1668, Percent_YoY: 0.18},
//   { name: 'May', Sales: 1890 , Expenses: 1134, Percent_YoY: 0.19},
//   { name: 'Jun', Sales: 2390 , Expenses: 1434, Percent_YoY: 0.14},
//   { name: 'Jul', Sales: 3490 , Expenses: 2094, Percent_YoY: 0.15},
// ];



export default function LineChart({symbol}) {

  const [isExpanded, setIsExpanded] = useState(false);
  const ExpandIcon  = createElement(Maximize2);
  const MinimizeIcon = createElement(Minimize2);
  
  return (

    <div className={`${styles.background} ${isExpanded ? styles.expanded:''}`}>

      <div className={styles.chartHeader}>
        
        <h4 className={styles.chartTitle}>{symbol}</h4>

        <button onClick={()=>setIsExpanded(!isExpanded)} className={styles.actionBtn}>
          {isExpanded ? MinimizeIcon : ExpandIcon}
        </button>

      </div>

      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={assetPrice.filter((s) => s.symbol === symbol)} margin={{top:5, right:-40, left:-40, bottom:40}}>
          
          <CartesianGrid strokeDasharray="3 3" />
          
          <XAxis dataKey="day" tick={{
                                      fontFamily:'Courier New',
                                      fontSize: isExpanded ? 16 : 6
                                      }} />
          <YAxis yAxisId="left" tick={{
                                      fontFamily:'Courier New',
                                      fontSize: isExpanded ? 16 : 6
                                      }} />
          <YAxis yAxisId = "right" orientation="right" domain={[0,1]} tick ={{
                                        fontFamily:'Courier New',
                                        fontSize: isExpanded ? 16 : 6
                                      }} />
          
          <Tooltip contentStyle={{
                                  fontFamily: 'Courier New',
                                  fontSize: isExpanded ? 16 : 6
                                  }} />
          <Legend font 
          
          wrapperStyle={{
                                  fontFamily: 'Courier New',
                                  fontSize: isExpanded ? 16 : 6
                                }} />
          
          
          <Line yAxisId="left" type="monotone" dataKey="price" stroke="#8884d8" dot ={{r:2}} activeDot={{ r: 4 }} />
          {/* <Line yAxisId="left" type="monotone" dataKey="Expenses" stroke="#8884d8" dot ={{r:2}} activeDot={{ r: 4 }} /> */}
          {/* <Bar yAxisId="right" dataKey="Percent_YoY" fill="#413ea0">
            <LabelList 
            
            formatter={(value)=>`${(value*100).toFixed(0)}%`}
            dataKey="Percent_YoY"
            position="top"
            fontSize={isExpanded ? 16 : 6}
            />
            </Bar> */}
        </ComposedChart >
      </ResponsiveContainer>

    </div>
  );
}