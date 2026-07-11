import { Box, Toolbar } from '@mui/material';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { tokens } from '../../theme';
import { mockDataContacts } from '../../data/mockData';

import Header from '../../components/Header';
import { useTheme } from '@mui/material';

const Contacts = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: 'id', headerName: 'ID', flex: 0.5 },
    { field: 'regstrarId', headerName: 'Registrar ID' },
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      cellClassName: 'name-column-cell',
    },
    {
      field: 'age',
      headerName: 'Age',
      type: 'number',
      headerAlign: 'left',
      align: 'left',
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
      field: 'address',
      headerName: 'Address',
      flex: 1,
    },
    {
      field: 'city',
      headerName: 'City',
      flex: 1,
    },
    {
      field: 'zipCode',
      headerName: 'ZipCode',
      flex: 1,
      cellClassName: 'name-column-cell',
    },
  ];

  return (
    <Box m="20px">
      <Header
        title="CONTACTS"
        subtitle="List of Contacts for future reference"
      />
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
          //This is a toolbar that we shall add that has a filter
          '& .MuiDataGrid-toolbarContainer .MuiButton-text': {
            color: `${colors.grey[100]} !important`,
          },
        }}
      >
        {/* Grid Toolbar for filtering did not work */}
        <DataGrid
          rows={mockDataContacts}
          columns={columns}
          components={{ toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default Contacts;
