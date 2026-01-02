import React from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Filter,
  ArrowUp,
  ArrowDown
} from 'lucide-react'

const Table = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = 'No data found',
  onRowClick,
  className = '',
  striped = false,
  hoverable = true,
  pagination = false,
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange,
  onSort,
  sortField = '',
  sortDirection = 'asc',
  showFilters = false,
  filters = {},
  onFilterChange,
  actions = [],
  showCheckboxes = false,
  selectedRows = [],
  onSelectRow,
  onSelectAllRows,
  compact = false,
  bordered = true
}) => {
  // Handle sort click
  const handleSort = (field, sortable) => {
    if (!sortable || !onSort) return

    let newDirection = 'asc'
    if (sortField === field) {
      newDirection = sortDirection === 'asc' ? 'desc' : 'asc'
    }

    onSort(field, newDirection)
  }

  // Handle row click
  const handleRowClick = (item, index) => {
    if (onRowClick) {
      onRowClick(item, index)
    }
  }

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && onPageChange) {
      onPageChange(page)
    }
  }

  // Handle filter change
  const handleFilterChange = (field, value) => {
    if (onFilterChange) {
      onFilterChange({ ...filters, [field]: value })
    }
  }

  // Render sort icon
  const renderSortIcon = (field, sortable) => {
    if (!sortable) return null

    if (sortField === field) {
      return sortDirection === 'asc'
        ? <ArrowUp className="w-3 h-3 ml-1" />
        : <ArrowDown className="w-3 h-3 ml-1" />
    }

    return <ArrowUp className="w-3 h-3 ml-1 opacity-30" />
  }

  // Calculate pagination info
  const getPaginationInfo = () => {
    const start = (currentPage - 1) * itemsPerPage + 1
    const end = Math.min(currentPage * itemsPerPage, totalItems)
    return `Showing ${start} to ${end} of ${totalItems} entries`
  }

  // Render loading state
  if (loading) {
    return (
      <div className={`bg-white rounded-3xl p-8 border border-slate-100 shadow-sm ${className}`}>
        <div className="flex flex-col items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-slate-500 font-medium">Loading data...</p>
        </div>
      </div>
    )
  }

  // Render empty state
  if (!loading && data.length === 0) {
    return (
      <div className={`bg-white rounded-3xl p-8 border border-slate-100 shadow-sm ${className}`}>
        <div className="text-center py-12">
          <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No Data Available</h3>
          <p className="text-slate-500">{emptyMessage}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden ${className}`}>
      {/* Filters */}
      {showFilters && (
        <div className="p-4 bg-slate-50/50 border-b border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {columns.map((column) => (
              column.filterable && (
                <div key={column.key} className="space-y-1">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {column.title}
                  </label>
                  {column.filterType === 'select' ? (
                    <select
                      value={filters[column.key] || ''}
                      onChange={(e) => handleFilterChange(column.key, e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium appearance-none"
                    >
                      <option value="">All</option>
                      {column.filterOptions?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      placeholder={`Filter by ${column.title.toLowerCase()}...`}
                      value={filters[column.key] || ''}
                      onChange={(e) => handleFilterChange(column.key, e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                    />
                  )}
                </div>
              )
            ))}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className={`min-w-full divide-y divide-slate-100 ${compact ? 'text-sm' : ''}`}>
          <thead className="bg-slate-50/80">
            <tr>
              {/* Checkbox column */}
              {showCheckboxes && (
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider w-10">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === data.length && data.length > 0}
                    onChange={(e) => onSelectAllRows?.(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
              )}

              {/* Column headers */}
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider ${column.className || ''} ${column.sortable ? 'cursor-pointer hover:text-slate-700 hover:bg-slate-100 transition-colors' : ''
                    }`}
                  onClick={() => handleSort(column.key, column.sortable)}
                >
                  <div className="flex items-center gap-1">
                    {column.title}
                    {column.sortable && renderSortIcon(column.key, column.sortable)}
                  </div>
                </th>
              ))}

              {/* Actions column */}
              {actions.length > 0 && (
                <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className={`bg-white divide-y divide-slate-100`}>
            {data.map((item, index) => (
              <tr
                key={item.id || index}
                className={`group transition-all duration-200 ${onRowClick ? 'cursor-pointer' : ''} ${hoverable ? 'hover:bg-slate-50/80' : ''}`}
                onClick={() => handleRowClick(item, index)}
              >
                {/* Checkbox cell */}
                {showCheckboxes && (
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(item.id)}
                      onChange={(e) => onSelectRow?.(item.id, e.target.checked)}
                      onClick={(e) => e.stopPropagation()}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                )}

                {/* Data cells */}
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-6 py-4 text-sm text-slate-700 font-medium ${compact ? 'py-2' : ''} ${column.className || ''} ${column.truncate ? 'truncate max-w-xs' : ''
                      }`}
                  >
                    {column.render
                      ? column.render(item[column.key], item, index)
                      : column.formatter
                        ? column.formatter(item[column.key])
                        : item[column.key] !== undefined && item[column.key] !== null
                          ? String(item[column.key])
                          : <span className="text-slate-400">-</span>}
                  </td>
                ))}

                {/* Actions cell */}
                {actions.length > 0 && (
                  <td
                    className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {actions.map((action, actionIndex) => {
                        const Icon = action.icon
                        const isVisible = action.isVisible ? action.isVisible(item) : true

                        if (!isVisible) return null

                        return (
                          <button
                            key={actionIndex}
                            onClick={() => action.onClick(item, index)}
                            className={`inline-flex items-center p-2 rounded-lg text-xs font-bold transition-all hover:scale-105 active:scale-95 ${action.variant === 'danger'
                                ? 'text-red-700 bg-red-50 hover:bg-red-100'
                                : action.variant === 'success'
                                  ? 'text-green-700 bg-green-50 hover:bg-green-100'
                                  : 'text-blue-700 bg-blue-50 hover:bg-blue-100'
                              }`}
                            title={action.title}
                          >
                            {Icon && <Icon className="w-4 h-4" />}
                            {action.label && <span className="ml-1">{action.label}</span>}
                          </button>
                        )
                      })}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="px-6 py-4 bg-white border-t border-slate-100 flex items-center justify-between">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`relative inline-flex items-center px-4 py-2 border border-slate-200 text-sm font-medium rounded-xl ${currentPage === 1
                  ? 'bg-slate-50 text-slate-400 cursor-not-allowed'
                  : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
            >
              Previous
            </button>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`relative inline-flex items-center px-4 py-2 border border-slate-200 text-sm font-medium rounded-xl ${currentPage === totalPages
                  ? 'bg-slate-50 text-slate-400 cursor-not-allowed'
                  : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-500 font-medium">
                {getPaginationInfo()}
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex shadow-sm rounded-xl -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  className={`relative inline-flex items-center px-2 py-2 rounded-l-xl border border-slate-200 bg-white text-sm font-medium ${currentPage === 1
                      ? 'text-slate-300 cursor-not-allowed'
                      : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                  <span className="sr-only">First</span>
                  <ChevronsLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`relative inline-flex items-center px-2 py-2 border border-slate-200 bg-white text-sm font-medium ${currentPage === 1
                      ? 'text-slate-300 cursor-not-allowed'
                      : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                  <span className="sr-only">Previous</span>
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {/* Page numbers */}
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-bold ${currentPage === pageNum
                          ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                          : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                    >
                      {pageNum}
                    </button>
                  )
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`relative inline-flex items-center px-2 py-2 border border-slate-200 bg-white text-sm font-medium ${currentPage === totalPages
                      ? 'text-slate-300 cursor-not-allowed'
                      : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                  <span className="sr-only">Next</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  className={`relative inline-flex items-center px-2 py-2 rounded-r-xl border border-slate-200 bg-white text-sm font-medium ${currentPage === totalPages
                      ? 'text-slate-300 cursor-not-allowed'
                      : 'text-slate-500 hover:bg-slate-50'
                    }`}
                >
                  <span className="sr-only">Last</span>
                  <ChevronsRight className="h-5 w-5" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Export the Table component
export default Table

// Helper function to create table configurations
export const createTableConfig = (config) => config
