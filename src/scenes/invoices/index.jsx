import { Box, Typography, useTheme } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { tokens } from '../../theme';
import { mockDataInvoices } from '../../data/mockData';

import Header from '../../components/Header';

const Invoices = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: 'id', headerName: 'ID' },
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      cellClassName: 'name-column-cell',
    },

    {
      field: 'phone',
      headerName: 'Phone Number',
      flex: 1,
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1,
    },
    {
      field: 'cost',
      headerName: 'Cost',
      flex: 1,
      renderCell: (params) => (
        <Typography color={colors.greenAccent[500]}>
          ${params.row.cost}
        </Typography>
      ),
    },
    {
      field: 'date',
      headerName: 'Date',
      flex: 1,
    },
  ];

  return (
    <Box m="20px">
      <Header title="INVOICES" subtitle="List of Invoice Balances" />
      <Box
        m="40px 0 0 0"
        height="75vh"
        sx={{
          // 1. Remove the main outer border
          '& .MuiDataGrid-root': {
            border: 'none',
          },
          // 2. Remove borders from the cells AND the rows
          '& .MuiDataGrid-cell': {
            borderBottom: 'none !important',
          },
          '& .MuiDataGrid-row': {
            borderBottom: 'none !important',
          },
          // 3. Match your custom column class (Ensure this matches your 'columns' definition!)
          '& .name-column--cell': {
            color: `${colors.greenAccent[300]} !important`,
          },
          // 4. Header Styling (Singular 'columnHeader' usually works best)
          '& .MuiDataGrid-columnHeader': {
            backgroundColor: `${colors.blueAccent[700]} !important`,
            borderBottom: 'none !important',
          },
          // 5. Background for the middle section
          '& .MuiDataGrid-virtualScroller': {
            backgroundColor: colors.primary[400],
          },
          // 6. Footer Styling
          '& .MuiDataGrid-footerContainer': {
            borderTop: 'none !important',
            backgroundColor: colors.blueAccent[700],
          },
          // 7. Hide the tiny separators between headers
          '& .MuiDataGrid-columnSeparator': {
            visibility: 'hidden',
          },
          //Add a checkbox for this one
          '& .Muicheckbox-root': {
            color: `${colors.greenAccent[400]} !important`,
          },
        }}
      >
        <DataGrid checkboxSelection rows={mockDataInvoices} columns={columns} />
      </Box>
    </Box>
  );
};

export default Invoices;
