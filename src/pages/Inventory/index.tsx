import {
  Box,
  Button,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import {
  DataGrid,
  type GridColDef,
  type GridPaginationModel,
  type GridSortModel,
} from '@mui/x-data-grid';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ConfirmDialog } from '@/components/dialogs/ConfirmDialog';
import { SpareDetailDrawer } from '@/components/dialogs/SpareDetailDrawer';
import { SpareFormDialog } from '@/components/dialogs/SpareFormDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { StockStatusChip } from '@/components/common/StockStatusChip';
import {
  DEFAULT_INVENTORY_PAGE_SIZE,
  INVENTORY_PAGE_SIZE_OPTIONS,
} from '@/constants/inventory';
import { PAGE_DEFINITIONS } from '@/constants/pages';
import { useAuth } from '@/hooks/useAuth';
import { inventoryService } from '@/services/InventoryService';
import type { Spare, SpareInput } from '@/types/Spare';
import { formatDateTime } from '@/utils/helpers';

function InventoryPage() {
  const page = PAGE_DEFINITIONS.inventory;
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [rows, setRows] = useState<Spare[]>([]);
  const [rowCount, setRowCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: DEFAULT_INVENTORY_PAGE_SIZE,
  });
  const [sortModel, setSortModel] = useState<GridSortModel>([{ field: 'updatedAt', sort: 'desc' }]);

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [selectedSpare, setSelectedSpare] = useState<Spare | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Spare | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const actor = useMemo(
    () => ({
      id: user?.id ?? '',
      name: user?.fullName ?? 'System',
    }),
    [user],
  );

  const loadInventory = useCallback(async () => {
    setLoading(true);
    const sort = sortModel[0];
    const response = await inventoryService.list({
      page: paginationModel.page + 1,
      pageSize: paginationModel.pageSize,
      search,
      sortField: (sort?.field as keyof Spare | undefined) ?? 'updatedAt',
      sortOrder: sort?.sort ?? 'desc',
    });

    if (response.success && response.data) {
      setRows(response.data.rows);
      setRowCount(response.data.total);
    } else {
      toast.error(response.message);
    }
    setLoading(false);
  }, [paginationModel.page, paginationModel.pageSize, search, sortModel]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadInventory();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadInventory]);

  useEffect(() => {
    const state = location.state as { openAdd?: boolean } | null;
    if (!state?.openAdd) {
      return;
    }

    const timer = window.setTimeout(() => {
      setFormMode('add');
      setSelectedSpare(null);
      setFormOpen(true);
      navigate(location.pathname, { replace: true, state: null });
    }, 0);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.state, navigate]);

  const columns = useMemo<GridColDef<Spare>[]>(
    () => [
      { field: 'sapCode', headerName: 'SAP Code', flex: 1, minWidth: 120 },
      { field: 'materialDescription', headerName: 'Material Description', flex: 1.5, minWidth: 180 },
      { field: 'simpleDescription', headerName: 'Simple Description', flex: 1, minWidth: 140 },
      { field: 'category', headerName: 'Category', flex: 1, minWidth: 120 },
      { field: 'location', headerName: 'Location', flex: 1, minWidth: 120 },
      { field: 'application', headerName: 'Application', flex: 1, minWidth: 120 },
      {
        field: 'quantityOnHand',
        headerName: 'Qty',
        type: 'number',
        width: 90,
      },
      {
        field: 'status',
        headerName: 'Status',
        width: 130,
        sortable: false,
        renderCell: ({ row }) => <StockStatusChip status={row.status} />,
      },
      {
        field: 'updatedAt',
        headerName: 'Updated',
        flex: 1,
        minWidth: 150,
        valueFormatter: (value) => formatDateTime(String(value)),
      },
    ],
    [],
  );

  const handleCreateOrUpdate = async (values: SpareInput) => {
    setSubmitting(true);
    const response =
      formMode === 'add'
        ? await inventoryService.create(values, actor)
        : await inventoryService.update(selectedSpare!.id, values, actor);

    setSubmitting(false);

    if (!response.success) {
      toast.error(response.message);
      return;
    }

    toast.success(response.message);
    setFormOpen(false);
    setSelectedSpare(null);
    void loadInventory();
  };

  const handleDelete = async () => {
    if (!deleteTarget) {
      return;
    }

    setSubmitting(true);
    const response = await inventoryService.delete(deleteTarget.id, actor);
    setSubmitting(false);

    if (!response.success) {
      toast.error(response.message);
      return;
    }

    toast.success(response.message);
    setDeleteTarget(null);
    setDrawerOpen(false);
    void loadInventory();
  };

  return (
    <PageContainer title={page.title} description={page.description}>
      <Stack spacing={2.5}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', md: 'center' },
          }}
        >
          <TextField
            size="small"
            placeholder="Search SAP Code, descriptions, category, location, application..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                setSearch(searchInput.trim());
                setPaginationModel((current) => ({ ...current, page: 0 }));
              }
            }}
            sx={{ minWidth: { md: 420 }, flex: 1 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Stack direction="row" spacing={1}>
            <Button
              variant="outlined"
              onClick={() => {
                setSearch(searchInput.trim());
                setPaginationModel((current) => ({ ...current, page: 0 }));
              }}
            >
              Search
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {
                setFormMode('add');
                setSelectedSpare(null);
                setFormOpen(true);
              }}
            >
              Add Spare
            </Button>
          </Stack>
        </Stack>

        <Box
          sx={{
            height: 620,
            width: '100%',
            backgroundColor: 'background.paper',
            borderRadius: 2,
            border: 1,
            borderColor: 'divider',
          }}
        >
          {!loading && rows.length === 0 ? (
            <Box sx={{ p: 3 }}>
              <EmptyState
                title="No spare records found"
                description="Create your first spare inventory record to begin managing stock."
                action={
                  <Button variant="contained" startIcon={<AddIcon />} onClick={() => setFormOpen(true)}>
                    Add Spare
                  </Button>
                }
              />
            </Box>
          ) : (
            <DataGrid
              rows={rows}
              columns={columns}
              loading={loading}
              rowCount={rowCount}
              paginationMode="server"
              sortingMode="server"
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              sortModel={sortModel}
              onSortModelChange={setSortModel}
              pageSizeOptions={[...INVENTORY_PAGE_SIZE_OPTIONS]}
              disableRowSelectionOnClick
              onRowClick={(params) => {
                setSelectedSpare(params.row);
                setDrawerOpen(true);
              }}
              sx={{
                border: 0,
                '& .MuiDataGrid-row': { cursor: 'pointer' },
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: 'neutral.light',
                },
              }}
            />
          )}
        </Box>

        {!loading && rowCount > 0 ? (
          <Typography variant="caption" color="text.secondary">
            Showing server-paginated inventory records. Click a row to view details.
          </Typography>
        ) : null}
      </Stack>

      <SpareFormDialog
        open={formOpen}
        mode={formMode}
        initialValues={selectedSpare}
        loading={submitting}
        onClose={() => setFormOpen(false)}
        onSubmit={handleCreateOrUpdate}
      />

      <SpareDetailDrawer
        open={drawerOpen}
        spare={selectedSpare}
        onClose={() => setDrawerOpen(false)}
        onEdit={(spare) => {
          setFormMode('edit');
          setSelectedSpare(spare);
          setFormOpen(true);
        }}
        onDelete={(spare) => setDeleteTarget(spare)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Spare"
        description={`Are you sure you want to delete spare ${deleteTarget?.sapCode ?? ''}? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={submitting}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </PageContainer>
  );
}

export default InventoryPage;
