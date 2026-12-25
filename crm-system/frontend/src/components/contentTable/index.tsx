import type { ReactNode } from "react";
import "./style.css"

export type Column<Type> = {
   header: string;
   render: (item: Type) => ReactNode;
};

type dataTableProps<Type> = {
   items: Type[];
   getID: (item: Type) => string;
   columns: Column<Type>[];
   emptyMessage?: string;
};

export function DataTable<Type>({
   items,
   getID,
   columns,
   emptyMessage = "Nenhum item encontrado",
}: dataTableProps<Type>) {
   if (items.length === 0) {
      return <p className="data-table_empty">{emptyMessage}</p>
   };

   return (
      <div className="table-wrapper">
         <table className="table">
               <thead>
                  <tr>
                     {columns.map((column, index) => (
                        <th key={index}>{column.header}</th>
                     ))}
                  </tr>
               </thead>
               <tbody>
                  {items.map((item) => (
                     <tr key={getID(item)}>
                        {columns.map((column, index) => (
                           <td key={index}>{column.render(item)}</td>
                        ))}
                     </tr>
                  ))}
               </tbody>
         </table>
      </div>
   )
};
