import { useState } from 'react';
import { tokens } from '../../theme';

//Pro side bar is the package that enables you to build nice sidebars in react
import { ProSidebar, Menu, MenuItem } from 'react-pro-sidebar';
import 'react-pro-sidebar/dist/css/styles.css';

//Import components from material ui
import { Box, useTheme, IconButton, Typography } from '@mui/material';

//This allows us to have links when we click on the navigation items
import { Link } from 'react-router-dom';

import {
  HomeOutlined,
  PeopleOutlined,
  ContactsOutlined,
  ReceiptOutlined,
  PersonOutlined,
  CalendarTodayOutlined,
  HelpOutlined,
  BarChartOutlined,
  PieChartOutlineOutlined,
  TimelineOutlined, // Corrected name
  MenuOutlined,
  MapOutlined,
} from '@mui/icons-material';

//Creating the Icon component
const Item = ({ title, to, icon, selected, setSelected }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <MenuItem
      active={selected === title}
      color={colors.grey[100]}
      onClick={() => setSelected(title)}
      icon={icon}
    >
      <Typography>{title}</Typography>
      <Link to={to} />
    </MenuItem>
  );
};

const SideBar = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  //Check the state of the Side bar, is it collapsed or not
  const [isCollapsed, setIsCollapsed] = useState(false);

  //Check the selected menu item and decide what to render
  //We are overriding the stiles of pro side bar using !important
  const [selected, setSelected] = useState('Dashboard');
  return (
    <Box
      sx={{
        '& .pro-sidebar-inner': {
          background: `${colors.primary[400]} !important`,
        },
        '& .pro-icon-wrapper': {
          background: 'transparent !important',
        },
        '& .pro-inner-item': {
          padding: '5px 35px 5px 20px !important',
        },
        '& .pro-inner-item:hover': {
          color: '#868dfb !important',
        },
        '& .pro-menu-item.active': {
          color: '#6870fa !important',
        },
      }}
    >
      <ProSidebar collapsed={isCollapsed}>
        <Menu iconShape="square">
          {/* LOGO AND MENU ICON */}
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <MenuOutlined /> : undefined}
            style={{
              margin: '10px 0 20px 0',
              color: colors.grey[100],
            }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                ml="15px"
              >
                <Typography variant="h3" color={colors.grey[100]}>
                  ADMINS
                </Typography>
                <IconButton onClick={() => setIsCollapsed(!isCollapsed)}>
                  <MenuOutlined />
                </IconButton>
              </Box>
            )}
          </MenuItem>
          {/* USER */}
          {!isCollapsed && (
            <Box mb="25">
              <Box display="flex" justifyContent="center" alignItems="center">
                <img
                  alt="profile-user"
                  width="100px"
                  height="100px"
                  src="user.jpg"
                  style={{ cursor: 'pointer', borderRadius: '50%' }}
                />
              </Box>
              <Box textAlign="center">
                <Typography
                  variant="h2"
                  color={colors.grey[100]}
                  fontWeight="bold"
                  sx={{ m: '10px 0 0 0' }}
                >
                  Amos Dev
                </Typography>
                <Typography variant="h5" color={colors.greenAccent[500]}>
                  VP Super Admin
                </Typography>
              </Box>
            </Box>
          )}

          {/* MENU ITEMS */}
          <Box paddingLeft={isCollapsed ? undefined : '10%'}>
            <Item
              title="Dashboard"
              icon={<HomeOutlined />}
              to="/"
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: '15px 0 5px 20px' }}
            >
              Data
            </Typography>
            <Item
              title="Manage Team"
              icon={<PeopleOutlined />}
              to="/team"
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Contacts Information"
              icon={<ContactsOutlined />}
              to="/contacts"
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Invoices Balances"
              icon={<ReceiptOutlined />}
              to="/invoices"
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: '15px 0 5px 20px' }}
            >
              Pages
            </Typography>
            <Item
              title="Profile Form"
              icon={<PersonOutlined />}
              to="/form"
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Calendar"
              icon={<CalendarTodayOutlined />}
              to="/calendar"
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="FAQ"
              icon={<HelpOutlined />}
              to="/faq"
              selected={selected}
              setSelected={setSelected}
            />
            <Typography
              variant="h6"
              color={colors.grey[300]}
              sx={{ m: '15px 0 5px 20px' }}
            >
              Charts
            </Typography>
            <Item
              title="Bar Chart"
              icon={<BarChartOutlined />}
              to="/bar"
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Pie Chart"
              icon={<PieChartOutlineOutlined />}
              to="/pie"
              selected={selected}
              setSelected={setSelected}
            />

            <Item
              title="Line Chart"
              icon={<TimelineOutlined />}
              to="/line"
              selected={selected}
              setSelected={setSelected}
            />
            <Item
              title="Geography Chart"
              icon={<MapOutlined />}
              to="/geography"
              selected={selected}
              setSelected={setSelected}
            />
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default SideBar;
