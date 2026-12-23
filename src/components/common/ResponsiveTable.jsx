import { motion } from 'framer-motion';
import { FaEye, FaEdit, FaTrash } from 'react-icons/fa';

const ResponsiveTable = ({ 
  columns, 
  data, 
  onView, 
  onEdit, 
  onDelete,
  renderMobileCard,
  minWidth = '800px'
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full" style={{ minWidth }}>
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <tr>
              {columns.map((col, i) => (
                <th key={i} className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">
                  {col.label}
                </th>
              ))}
              <th className="px-8 py-5 text-left font-bold text-gray-900 dark:text-white">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <motion.tr 
                key={row.id || i} 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ delay: i * 0.05 }} 
                className="border-t border-gray-100 dark:border-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 dark:hover:from-orange-900/10 dark:hover:to-red-900/10 transition-all">
                {columns.map((col, j) => (
                  <td key={j} className="px-8 py-5">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
                <td className="px-8 py-5">
                  <div className="flex gap-2">
                    {onView && (
                      <button onClick={() => onView(row)} className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all group">
                        <FaEye className="text-blue-600 group-hover:scale-110 transition-transform" />
                      </button>
                    )}
                    {onEdit && (
                      <button onClick={() => onEdit(row)} className="p-2 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-xl transition-all group">
                        <FaEdit className="text-orange-600 group-hover:scale-110 transition-transform" />
                      </button>
                    )}
                    {onDelete && (
                      <button onClick={() => onDelete(row)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all group">
                        <FaTrash className="text-red-600 group-hover:scale-110 transition-transform" />
                      </button>
                    )}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden p-4 space-y-4">
        {data.map((row, i) => (
          <motion.div
            key={row.id || i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            {renderMobileCard(row, { onView, onEdit, onDelete })}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ResponsiveTable;
