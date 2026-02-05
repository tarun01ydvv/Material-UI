# Quick Start Guide

## 🚀 Running the Project

```bash
cd material-ui-responsive
npm install  # Already done
npm run dev  # Server running at http://localhost:5173
```

## 📱 Three Implementations

### 1️⃣ Landing Page
**Features:**
- Material UI Grid, Container, and Typography
- Responsive hero section
- 6 feature cards (1/2/3 columns)
- Statistics boxes (1/2/4 columns)
- Call-to-action section

**Responsive Behavior:**
- Mobile: All sections stack vertically
- Tablet: 2 columns for features and stats
- Desktop: 3 columns for features, 4 for stats

### 2️⃣ Dashboard
**Features:**
- Top navbar with menu icon
- Collapsible sidebar
- 4 gradient statistics cards
- 6 project cards with progress bars
- Built with `styled-components`

**Responsive Behavior:**
- Mobile: Temporary drawer sidebar, 1 card per row
- Tablet: 2 cards per row
- Desktop: Persistent sidebar, 3 cards per row

### 3️⃣ Admin Panel
**Features:**
- Light/Dark theme toggle (top-right switch)
- ThemeProvider with custom overrides
- 4 themed statistics cards
- 3-panel layout (users, actions, activity)
- Projects table
- Styled Button, Card, and AppBar overrides

**Responsive Behavior:**
- Mobile: All panels stack, table hides columns
- Tablet: Stats show 2 per row
- Desktop: 3 panels side-by-side, all columns visible

## 🎯 Testing Responsiveness

1. **Open DevTools**: Press F12
2. **Toggle Device Toolbar**: Click device icon or Ctrl+Shift+M
3. **Test These Sizes**:
   - iPhone SE (375px) - Mobile
   - iPad (768px) - Tablet  
   - Desktop (1200px+) - Desktop

## 🎨 Key Material UI Concepts

### Grid System
```jsx
<Grid container spacing={3}>
  <Grid item xs={12} sm={6} md={4}>
    Content
  </Grid>
</Grid>
```
- `xs={12}` = 100% width on mobile
- `sm={6}` = 50% width on tablet
- `md={4}` = 33% width on desktop

### Styled Components Override
```jsx
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  '&:hover': { transform: 'translateY(-4px)' }
}));
```

### Theme Switching
```jsx
const theme = createTheme({
  palette: {
    mode: darkMode ? 'dark' : 'light'
  }
});
```

## 🔧 Customization Tips

### Change Primary Color
In `App.jsx`:
```jsx
const theme = createTheme({
  palette: {
    primary: { main: '#your-color' }
  }
});
```

### Adjust Card Columns
In any Grid:
```jsx
<Grid item xs={12} sm={6} md={4} lg={3}>
  {/* Adjust numbers for different layouts */}
</Grid>
```

### Modify Sidebar Width
In `Dashboard.jsx`:
```jsx
const SidebarDrawer = styled(Drawer)`
  .MuiDrawer-paper {
    width: 280px; /* Change from 240px */
  }
`;
```

## 📊 Component Breakdown

| Component | Purpose | Key Features |
|-----------|---------|--------------|
| LandingPage | Marketing/Home | Grid, Typography, responsive sections |
| Dashboard | Data Overview | Sidebar, navbar, card grid, styled-components |
| AdminPanel | Control Center | Theme toggle, multi-panel, custom styled overrides |

## 🎓 Learning Objectives Achieved

✅ **Requirement A**: Landing page with Grid, Container, Typography  
✅ **Requirement B**: Dashboard with navbar, sidebar, responsive cards  
✅ **Requirement C**: Admin panel with theme switching and styled overrides  

## 🐛 Common Issues

**Issue**: Sidebar doesn't collapse on mobile  
**Solution**: Check that `useMediaQuery` is working and drawer variant changes

**Issue**: Theme doesn't apply to all components  
**Solution**: Ensure all components are wrapped in `<ThemeProvider>`

**Issue**: Cards not responsive  
**Solution**: Verify Grid item props have xs, sm, md breakpoints

## 📝 Navigation

Use the toggle buttons in the top navigation bar to switch between:
- **Landing Page** - Simple responsive layout
- **Dashboard** - Sidebar and card grid
- **Admin Panel** - Theme switching demo

## 🎉 What to Look For

1. **Resize your browser** - Watch layouts adapt
2. **Toggle theme** in Admin Panel - See dark mode
3. **Open sidebar** in Dashboard - See mobile drawer vs desktop persistent
4. **Hover over cards** - See smooth animations
5. **Check mobile view** - All layouts stack properly

---

**Enjoy exploring the responsive Material UI layouts! 🎨**
