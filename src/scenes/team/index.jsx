import { Box, Typography, useTheme } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { tokens } from '../../theme';
import { mockDataTeam } from '../../data/mockData';
import { AdminPanelSettingsOutlined } from '@mui/icons-material';
import { LockOpenOutlined } from '@mui/icons-material';
import { SecurityOutlined } from '@mui/icons-material';
import Header from '../../components/Header';

const Team = () => {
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
      cellClassName: 'name-column-cell',
    },
    {
      field: 'access',
      headerName: 'Access Level',
      flex: 1,
      renderCell: ({ row: { access } }) => {
        return (
          <Box
            width="60%"
            m="0 auto"
            mt="10px"
            p="5px"
            display="flex"
            justifyContent="center"
            backgroundColor={
              access === 'admin'
                ? colors.greenAccent[600]
                : colors.greenAccent[700]
            }
            borderRadius="4px"
          >
            {access === 'admin' && <AdminPanelSettingsOutlined />}
            {access === 'manager' && <SecurityOutlined />}
            {access === 'user' && <LockOpenOutlined />}
            <Typography color={colors.grey[100]} sx={{ ml: '5px' }}>
              {access}
            </Typography>
          </Box>
        );
      },
    },
  ];

  return (
    <Box m="20px">
      <Header title="TEAM" subtitle="Managing the Team Members" />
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
        }}
      >
        <DataGrid rows={mockDataTeam} columns={columns} />
      </Box>
    </Box>
  );
};

export default Team;
