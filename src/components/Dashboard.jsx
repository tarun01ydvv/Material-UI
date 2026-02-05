import { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  useMediaQuery,
  Avatar,
  Divider,
  Switch,
  FormControlLabel,
  Chip,
  LinearProgress,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Snackbar,
  Alert,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import NotificationsIcon from '@mui/icons-material/Notifications';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EmailIcon from '@mui/icons-material/Email';
import SecurityIcon from '@mui/icons-material/Security';
import PaletteIcon from '@mui/icons-material/Palette';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import styled from 'styled-components';

// Styled components using styled-components
const DashboardContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${props => props.darkMode ? '#121212' : '#f5f5f5'};
`;

const MainContent = styled.main`
  flex-grow: 1;
  padding: 24px;
  margin-top: 0;
  margin-left: ${props => props.sidebarOpen && !props.isMobile ? '240px' : '0'};
  transition: margin-left 0.3s ease;

  @media (max-width: 768px) {
    padding: 16px;
    margin-left: 0;
  }
`;

const StyledCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  }
`;

const StatCard = styled(Card)`
  background: ${props => props.gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: white;
  padding: 24px;
  height: 100%;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const StyledAppBar = styled(AppBar)`
  z-index: 1300 !important;
`;

const SidebarDrawer = styled(Drawer)`
  .MuiDrawer-paper {
    width: 240px;
    box-sizing: border-box;
    margin-top: 0;
    height: 100vh;
    border-right: 1px solid rgba(0, 0, 0, 0.12);
  }
`;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon /> },
  { text: 'Users', icon: <PeopleIcon /> },
  { text: 'Analytics', icon: <BarChartIcon /> },
  { text: 'Settings', icon: <SettingsIcon /> },
];

// Dashboard data
const stats = [
  { 
    title: 'Total Revenue', 
    value: '$45,231', 
    change: '+12.5%',
    icon: <AttachMoneyIcon sx={{ fontSize: 40 }} />,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  { 
    title: 'Total Orders', 
    value: '1,234', 
    change: '+8.2%',
    icon: <ShoppingCartIcon sx={{ fontSize: 40 }} />,
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  { 
    title: 'Active Users', 
    value: '8,952', 
    change: '+15.3%',
    icon: <PeopleIcon sx={{ fontSize: 40 }} />,
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  { 
    title: 'Growth Rate', 
    value: '23.5%', 
    change: '+5.4%',
    icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },
];

const cardData = [
  { title: 'Project Alpha', description: 'Design and development of new feature', status: 'In Progress', progress: 75 },
  { title: 'Marketing Campaign', description: 'Q1 marketing initiatives and strategy', status: 'Planning', progress: 30 },
  { title: 'UI Redesign', description: 'Complete overhaul of user interface', status: 'In Progress', progress: 60 },
  { title: 'Backend API', description: 'RESTful API development and testing', status: 'Completed', progress: 100 },
  { title: 'Mobile App', description: 'iOS and Android application development', status: 'In Progress', progress: 45 },
  { title: 'Data Analytics', description: 'Business intelligence dashboard', status: 'Planning', progress: 20 },
];

// Users data
const usersData = [
  { name: 'John Smith', email: 'john@example.com', role: 'Admin', status: 'Active', avatar: 'JS' },
  { name: 'Emma Wilson', email: 'emma@example.com', role: 'User', status: 'Active', avatar: 'EW' },
  { name: 'Michael Brown', email: 'michael@example.com', role: 'Manager', status: 'Inactive', avatar: 'MB' },
  { name: 'Sarah Davis', email: 'sarah@example.com', role: 'User', status: 'Active', avatar: 'SD' },
  { name: 'James Johnson', email: 'james@example.com', role: 'Admin', status: 'Active', avatar: 'JJ' },
  { name: 'Lisa Anderson', email: 'lisa@example.com', role: 'User', status: 'Active', avatar: 'LA' },
];

// Analytics data
const analyticsData = [
  { metric: 'Page Views', value: '245,678', change: '+18.2%', trend: 'up', color: '#667eea' },
  { metric: 'Unique Visitors', value: '45,231', change: '+12.5%', trend: 'up', color: '#f093fb' },
  { metric: 'Bounce Rate', value: '32.4%', change: '-5.3%', trend: 'down', color: '#4facfe' },
  { metric: 'Avg. Session', value: '4m 32s', change: '+8.7%', trend: 'up', color: '#43e97b' },
  { metric: 'Conversion Rate', value: '3.2%', change: '+2.1%', trend: 'up', color: '#fa709a' },
  { metric: 'Revenue per User', value: '$127', change: '+15.4%', trend: 'up', color: '#fee140' },
];

function Dashboard({ onNavigateHome }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedMenu, setSelectedMenu] = useState('Dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    weeklyReports: true,
    twoFactorAuth: true,
    loginAlerts: true,
    passwordExpiration: false,
    darkMode: false,
    compactView: true,
    showAnimations: true,
    selectedTheme: 0,
    marketingEmails: true,
    productUpdates: true,
    securityAlerts: true,
  });
  
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#667eea',
      },
      secondary: {
        main: '#764ba2',
      },
    },
  });
  
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSettingChange = (setting) => {
    setSettings(prev => ({ ...prev, [setting]: !prev[setting] }));
    setSnackbar({ open: true, message: `${setting.replace(/([A-Z])/g, ' $1').trim()} updated!` });
  };

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
    setSettings(prev => ({ ...prev, darkMode: !darkMode }));
    setSnackbar({ open: true, message: darkMode ? 'Light mode enabled' : 'Dark mode enabled' });
  };

  const handleThemeColorChange = (index) => {
    setSettings(prev => ({ ...prev, selectedTheme: index }));
    setSnackbar({ open: true, message: 'Theme color updated!' });
  };

  const handleButtonClick = (action) => {
    setSnackbar({ open: true, message: `${action} clicked!` });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const drawer = (
    <Box>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: 'primary.main' }}>D</Avatar>
        <Box>
          <Typography variant="subtitle1" fontWeight="bold">
            Dashboard
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Admin Panel
          </Typography>
        </Box>
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        <FormControlLabel
          control={
            <Switch
              checked={darkMode}
              onChange={handleThemeToggle}
              icon={<Brightness7Icon />}
              checkedIcon={<Brightness4Icon />}
            />
          }
          label={darkMode ? 'Dark Mode' : 'Light Mode'}
        />
      </Box>
      <Divider />
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={onNavigateHome}>
            <ListItemIcon>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="Back to Home" />
          </ListItemButton>
        </ListItem>
      </List>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton 
              selected={selectedMenu === item.text}
              onClick={() => setSelectedMenu(item.text)}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: 'primary.light',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'primary.light',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ color: selectedMenu === item.text ? 'primary.main' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <DashboardContainer darkMode={darkMode}>
        {/* Collapsible Sidebar */}
        <SidebarDrawer
        variant={isMobile ? 'temporary' : 'persistent'}
        open={sidebarOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
      >
        {drawer}
      </SidebarDrawer>

      {/* Main Content */}
      <MainContent sidebarOpen={sidebarOpen} isMobile={isMobile}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          {selectedMenu}
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          {selectedMenu === 'Dashboard' && "Welcome back! Here's what's happening with your projects today."}
          {selectedMenu === 'Users' && "Manage your team members and user permissions."}
          {selectedMenu === 'Analytics' && "Track your key performance metrics and insights."}
          {selectedMenu === 'Settings' && "Configure your application preferences and settings."}
        </Typography>

        {/* Dashboard View */}
        {selectedMenu === 'Dashboard' && (
          <>
            {/* Statistics Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              {stats.map((stat, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <StatCard gradient={stat.gradient}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Box>
                        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                          {stat.title}
                        </Typography>
                        <Typography variant="h4" fontWeight="bold" gutterBottom>
                          {stat.value}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                          {stat.change} from last month
                        </Typography>
                      </Box>
                      <Box sx={{ opacity: 0.7 }}>
                        {stat.icon}
                      </Box>
                    </Box>
                  </StatCard>
                </Grid>
              ))}
            </Grid>

            {/* Project Cards */}
            <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ mt: 4, mb: 2 }}>
              Active Projects
            </Typography>
            <Grid container spacing={3}>
              {cardData.map((card, index) => (
                <Grid item xs={12} sm={6} md={4} lg={4} key={index}>
                  <StyledCard>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" component="div" gutterBottom>
                        {card.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {card.description}
                      </Typography>
                      <Box sx={{ mt: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2" fontWeight="medium">
                            Progress
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {card.progress}%
                          </Typography>
                        </Box>
                        <Box 
                          sx={{ 
                            height: 8, 
                            backgroundColor: 'grey.200', 
                            borderRadius: 1,
                            overflow: 'hidden'
                          }}
                        >
                          <Box 
                            sx={{ 
                              height: '100%', 
                              width: `${card.progress}%`,
                              backgroundColor: card.status === 'Completed' ? 'success.main' : 'primary.main',
                              transition: 'width 0.3s ease'
                            }} 
                          />
                        </Box>
                      </Box>
                      <Box 
                        sx={{ 
                          mt: 2, 
                          px: 2, 
                          py: 0.5, 
                          backgroundColor: card.status === 'Completed' ? 'success.light' : 
                                          card.status === 'In Progress' ? 'info.light' : 'warning.light',
                          color: card.status === 'Completed' ? 'success.dark' : 
                                 card.status === 'In Progress' ? 'info.dark' : 'warning.dark',
                          borderRadius: 1,
                          display: 'inline-block'
                        }}
                      >
                        <Typography variant="caption" fontWeight="medium">
                          {card.status}
                        </Typography>
                      </Box>
                    </CardContent>
                    <CardActions>
                      <Button size="small" color="primary">
                        View Details
                      </Button>
                      <Button size="small" color="secondary">
                        Edit
                      </Button>
                    </CardActions>
                  </StyledCard>
                </Grid>
              ))}
            </Grid>
          </>
        )}

        {/* Users View */}
        {selectedMenu === 'Users' && (
          <Grid container spacing={3}>
            {usersData.map((user, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <StyledCard>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56, mr: 2 }}>
                        {user.avatar}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" component="div">
                          {user.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {user.email}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                      <Chip 
                        label={user.role} 
                        size="small" 
                        color="primary"
                        variant="outlined"
                      />
                      <Chip 
                        label={user.status} 
                        size="small" 
                        color={user.status === 'Active' ? 'success' : 'default'}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Last login: 2 hours ago
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small">Edit</Button>
                    <Button size="small" color="error">Remove</Button>
                  </CardActions>
                </StyledCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Analytics View */}
        {selectedMenu === 'Analytics' && (
          <Grid container spacing={3}>
            {analyticsData.map((item, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <StyledCard>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {item.metric}
                        </Typography>
                        <Typography variant="h4" fontWeight="bold" sx={{ color: item.color }}>
                          {item.value}
                        </Typography>
                      </Box>
                      <BarChartIcon sx={{ fontSize: 40, color: item.color, opacity: 0.7 }} />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip 
                        label={item.change}
                        size="small"
                        color={item.trend === 'up' ? 'success' : 'error'}
                        icon={item.trend === 'up' ? <TrendingUpIcon /> : <TrendingUpIcon style={{ transform: 'rotate(180deg)' }} />}
                      />
                      <Typography variant="caption" color="text.secondary">
                        vs last period
                      </Typography>
                    </Box>
                    <Box sx={{ mt: 2 }}>
                      <LinearProgress 
                        variant="determinate" 
                        value={Math.abs(parseFloat(item.change))} 
                        sx={{ 
                          height: 6, 
                          borderRadius: 3,
                          backgroundColor: 'grey.200',
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: item.color
                          }
                        }} 
                      />
                    </Box>
                  </CardContent>
                </StyledCard>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Settings View */}
        {selectedMenu === 'Settings' && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <StyledCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <NotificationsIcon sx={{ fontSize: 32, color: 'primary.main', mr: 2 }} />
                    <Typography variant="h6">Notifications</Typography>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <FormControlLabel
                    control={<Switch checked={settings.emailNotifications} onChange={() => handleSettingChange('emailNotifications')} />}
                    label="Email Notifications"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.pushNotifications} onChange={() => handleSettingChange('pushNotifications')} />}
                    label="Push Notifications"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.smsNotifications} onChange={() => handleSettingChange('smsNotifications')} />}
                    label="SMS Notifications"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.weeklyReports} onChange={() => handleSettingChange('weeklyReports')} />}
                    label="Weekly Reports"
                  />
                </CardContent>
              </StyledCard>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <StyledCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <SecurityIcon sx={{ fontSize: 32, color: 'error.main', mr: 2 }} />
                    <Typography variant="h6">Security</Typography>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <FormControlLabel
                    control={<Switch checked={settings.twoFactorAuth} onChange={() => handleSettingChange('twoFactorAuth')} />}
                    label="Two-Factor Authentication"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.loginAlerts} onChange={() => handleSettingChange('loginAlerts')} />}
                    label="Login Alerts"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.passwordExpiration} onChange={() => handleSettingChange('passwordExpiration')} />}
                    label="Password Expiration"
                  />
                  <Box sx={{ mt: 2 }}>
                    <Button variant="outlined" fullWidth onClick={() => handleButtonClick('Change Password')}>
                      Change Password
                    </Button>
                  </Box>
                </CardContent>
              </StyledCard>
            </Grid>

            <Grid item xs={12} md={6}>
              <StyledCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <PaletteIcon sx={{ fontSize: 32, color: 'success.main', mr: 2 }} />
                    <Typography variant="h6">Appearance</Typography>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <FormControlLabel
                    control={<Switch checked={darkMode} onChange={handleThemeToggle} />}
                    label="Dark Mode"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.compactView} onChange={() => handleSettingChange('compactView')} />}
                    label="Compact View"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.showAnimations} onChange={() => handleSettingChange('showAnimations')} />}
                    label="Show Animations"
                  />
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Theme Color
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      {['#667eea', '#f093fb', '#4facfe', '#43e97b'].map((color, i) => (
                        <Box
                          key={i}
                          onClick={() => handleThemeColorChange(i)}
                          sx={{
                            width: 40,
                            height: 40,
                            backgroundColor: color,
                            borderRadius: 1,
                            cursor: 'pointer',
                            border: settings.selectedTheme === i ? '3px solid black' : 'none',
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                </CardContent>
              </StyledCard>
            </Grid>

            <Grid item xs={12} md={6}>
              <StyledCard>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <EmailIcon sx={{ fontSize: 32, color: 'info.main', mr: 2 }} />
                    <Typography variant="h6">Email Preferences</Typography>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <FormControlLabel
                    control={<Switch checked={settings.marketingEmails} onChange={() => handleSettingChange('marketingEmails')} />}
                    label="Marketing Emails"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.productUpdates} onChange={() => handleSettingChange('productUpdates')} />}
                    label="Product Updates"
                  />
                  <FormControlLabel
                    control={<Switch checked={settings.securityAlerts} onChange={() => handleSettingChange('securityAlerts')} />}
                    label="Security Alerts"
                  />
                  <Box sx={{ mt: 2 }}>
                    <Button variant="outlined" fullWidth onClick={() => handleButtonClick('Update Email')}>
                      Update Email
                    </Button>
                  </Box>
                </CardContent>
              </StyledCard>
            </Grid>
          </Grid>
        )}
      </MainContent>
      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={3000} 
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </DashboardContainer>
  </ThemeProvider>
  );
}

export default Dashboard;
