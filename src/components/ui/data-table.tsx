import { useMemo, useCallback, useState } from 'react'
import { AgGridReact } from 'ag-grid-react'
import {
  type ColDef,
  type GridReadyEvent,
  type GridApi,
  type SelectionChangedEvent,
  type CellClickedEvent,
  type RowDoubleClickedEvent,
  type GridOptions,
  ModuleRegistry,
  AllCommunityModule
} from 'ag-grid-community'
import { useAppSelector } from '@/store'
import { selectEffectiveTheme } from '@/store/slices/themeSlice'
import { Button } from '@/components/ui/button'
import { TextField } from '@/components/ui/text-field'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/cn'

import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'

ModuleRegistry.registerModules([AllCommunityModule]);

export interface DataTableColumn<T = any> extends Omit<ColDef<T>, 'field'> {
  field: keyof T | string
  headerName?: string
  type?: 'text' | 'number' | 'date' | 'boolean' | 'actions'
  width?: number
  minWidth?: number
  maxWidth?: number
  sortable?: boolean
  filterable?: boolean
  resizable?: boolean
  pinned?: 'left' | 'right' | null
  hide?: boolean
  cellRenderer?: string | any
  cellRendererParams?: any
  valueFormatter?: (params: any) => string
  valueGetter?: (params: any) => any
}

export interface DataTableProps<T = any> {
  data: T[]
  columns: DataTableColumn<T>[]
  loading?: boolean
  height?: number | string
  className?: string
  rowSelection?: 'single' | 'multiple' | undefined
  onSelectionChanged?: (selectedRows: T[]) => void
  onCellClicked?: (params: CellClickedEvent) => void
  onRowDoubleClicked?: (params: RowDoubleClickedEvent) => void
  pagination?: boolean
  paginationPageSize?: number
  enableSearch?: boolean
  enableExport?: boolean
  enableColumnFilter?: boolean
  enableSorting?: boolean
  enableResizing?: boolean
  sideBar?: boolean
  suppressRowClickSelection?: boolean
  getRowId?: (params: any) => string
  defaultColDef?: ColDef
  gridOptions?: GridOptions
}

export function DataTable<T = any>({
  data,
  columns,
  loading = false,
  height = 400,
  className,
  rowSelection = undefined,
  onSelectionChanged,
  onCellClicked,
  onRowDoubleClicked,
  pagination = true,
  paginationPageSize = 50,
  enableSearch = true,
  enableExport = true,
  enableColumnFilter = true,
  enableSorting = true,
  enableResizing = true,
  sideBar = false,
  suppressRowClickSelection = false,
  getRowId,
  defaultColDef,
  gridOptions,
}: DataTableProps<T>) {
  const theme = useAppSelector(selectEffectiveTheme)
  const [gridApi, setGridApi] = useState<GridApi | null>(null)
  const [searchText, setSearchText] = useState('')
  const [selectedRows, setSelectedRows] = useState<T[]>([])

  const themeClass = theme === 'dark' ? 'ag-theme-alpine-dark' : 'ag-theme-alpine'

  const processedColumns = useMemo(() => {
    return columns.map((col): ColDef => ({
      field: typeof col.field === 'string' ? col.field : String(col.field),
      headerName: col.headerName || (typeof col.field === 'string' ? col.field : String(col.field)),
      width: col.width || 150,
      minWidth: col.minWidth || 100,
      maxWidth: col.maxWidth,
      sortable: col.sortable !== false && enableSorting,
      filter: col.filterable !== false && enableColumnFilter,
      resizable: col.resizable !== false && enableResizing,
      pinned: col.pinned,
      hide: col.hide,
      cellRenderer: col.cellRenderer,
      cellRendererParams: col.cellRendererParams,
      valueFormatter: col.valueFormatter,
      valueGetter: col.valueGetter,
    }))
  }, [columns, enableSorting, enableColumnFilter, enableResizing])

  const defaultColumnDef = useMemo((): ColDef => ({
    sortable: enableSorting,
    filter: enableColumnFilter,
    resizable: enableResizing,
    ...defaultColDef,
  }), [enableSorting, enableColumnFilter, enableResizing, defaultColDef])

  const onGridReady = useCallback((params: GridReadyEvent) => {
    setGridApi(params.api)
  }, [])

  const onSelectionChangedCallback = useCallback((event: SelectionChangedEvent) => {
    const selectedNodes = event.api.getSelectedRows()
    setSelectedRows(selectedNodes)
    onSelectionChanged?.(selectedNodes)
  }, [onSelectionChanged])

  const handleSearch = useCallback((value: string) => {
    setSearchText(value)
    if (gridApi) {
      gridApi.setGridOption('quickFilterText', value)
    }
  }, [gridApi])

  const handleExport = useCallback(() => {
    if (gridApi) {
      gridApi.exportDataAsCsv({
        fileName: `data-export-${new Date().toISOString().split('T')[0]}.csv`,
      })
    }
  }, [gridApi])

  const handleClearFilters = useCallback(() => {
    if (gridApi) {
      gridApi.setFilterModel(null)
      setSearchText('')
    }
  }, [gridApi])

  const handleAutoSizeColumns = useCallback(() => {
    if (gridApi) {
      gridApi.sizeColumnsToFit()
    }
  }, [gridApi])

  return (
    <div className={cn('space-y-4', className)}>
      {/* Toolbar */}
      {(enableSearch || enableExport) && (
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {enableSearch && (
              <TextField
                placeholder="Search..."
                value={searchText}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-64"
                startIcon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />
            )}
            {selectedRows.length > 0 && (
              <Badge variant="secondary">
                {selectedRows.length} selected
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearFilters}
            >
              Clear Filters
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleAutoSizeColumns}
            >
              Auto Size
            </Button>
            {enableExport && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
              >
                Export CSV
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Grid */}
      <div
        className={cn(themeClass, 'w-full')}
        style={{ height: typeof height === 'number' ? `${height}px` : height }}
      >
        <AgGridReact
          rowData={data}
          columnDefs={processedColumns}
          defaultColDef={defaultColumnDef}
          onGridReady={onGridReady}
          onSelectionChanged={onSelectionChangedCallback}
          onCellClicked={onCellClicked}
          onRowDoubleClicked={onRowDoubleClicked}
          rowSelection={rowSelection}
          suppressRowClickSelection={suppressRowClickSelection}
          pagination={pagination}
          paginationPageSize={paginationPageSize}
          sideBar={sideBar}
          getRowId={getRowId}
          loading={loading}
          loadingOverlayComponent="agLoadingOverlay"
          noRowsOverlayComponent="agNoRowsOverlay"
          animateRows={true}
          enableRangeSelection={true}
          enableCellTextSelection={true}
          suppressMenuHide={true}
          {...gridOptions}
        />
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div>
          Total: {data.length} rows
          {selectedRows.length > 0 && ` • ${selectedRows.length} selected`}
        </div>
        {loading && (
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
            Loading...
          </div>
        )}
      </div>
    </div>
  )
}

// Predefined cell renderers
export const cellRenderers = {
  // Boolean renderer with checkmark/cross
  boolean: (params: any) => {
    const value = params.value
    return value ? '✅' : '❌'
  },

  // Status badge renderer
  status: (params: any) => {
    const value = params.value
    const variant = params.colDef?.cellRendererParams?.variant || 'default'
    return `<span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-${variant}-100 text-${variant}-800">${value}</span>`
  },

  // Action buttons renderer
  actions: (params: any) => {
    const actions = params.colDef?.cellRendererParams?.actions || []
    return actions.map((action: any) =>
      `<button class="inline-flex items-center px-2 py-1 text-xs font-medium text-primary hover:text-primary/80 mr-2" onclick="window.handleTableAction('${action.type}', '${params.node.id}')">${action.label}</button>`
    ).join('')
  },

  // Date formatter
  date: (params: any) => {
    const value = params.value
    if (!value) return ''
    const date = new Date(value)
    return date.toLocaleDateString()
  },

  // Currency formatter
  currency: (params: any) => {
    const value = params.value
    if (value == null) return ''
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  },
}
