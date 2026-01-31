import React from 'react';
import { Brand, ProcessedImage } from '../types';

interface StatsTableProps {
  data: ProcessedImage['colorCounts'];
  brand: Brand;
}

const StatsTable: React.FC<StatsTableProps> = ({ data, brand }) => {
  const sortedCodes = Object.keys(data).sort((a, b) => {
      // Numerical sort if possible
      const numA = parseInt(a.replace(/\D/g, ''));
      const numB = parseInt(b.replace(/\D/g, ''));
      return numA - numB || a.localeCompare(b);
  });

  const totalBeads = (Object.values(data) as { count: number }[]).reduce((acc, curr) => acc + curr.count, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
        <h3 className="font-semibold text-slate-800">颜色统计 ({brand})</h3>
        <span className="text-sm font-medium text-slate-600 bg-slate-200 px-2 py-1 rounded">
          总计: {totalBeads} 颗
        </span>
      </div>
      <div className="overflow-x-auto max-h-[400px]">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50 sticky top-0">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">色样</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">色号</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">HEX</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">数量</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {sortedCodes.map((code) => {
              const { count, color } = data[code];
              return (
                <tr key={code} className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div 
                      className="w-8 h-8 rounded-full border border-slate-200 shadow-sm" 
                      style={{ backgroundColor: color.hex }}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                    {code}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-mono">
                    {color.hex}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-slate-900 font-bold">
                    {count}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StatsTable;