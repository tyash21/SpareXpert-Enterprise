export const KPI_DEFINITIONS = [
  { key: 'totalSpares', title: 'Total Spares', accentColor: '#E8F1FA' },
  { key: 'totalQuantity', title: 'Total Quantity', accentColor: '#E8F1FA' },
  { key: 'lowStock', title: 'Low Stock', accentColor: '#FFF4E5' },
  { key: 'outOfStock', title: 'Out of Stock', accentColor: '#FDECEA' },
  { key: 'todaysIssues', title: "Today's Issues", accentColor: '#E8F5EE' },
  { key: 'recentUpdates', title: 'Recent Updates', accentColor: '#F3F0FF' },
] as const;

export const QUICK_ACTIONS = [
  { id: 'add-spare', label: 'Add Spare', path: '/inventory', state: { openAdd: true } },
  { id: 'issue-spare', label: 'Issue Spare', path: '/spare-issue' },
  { id: 'view-inventory', label: 'View Inventory', path: '/inventory' },
  { id: 'view-history', label: 'Consumption History', path: '/history' },
] as const;

export const CHART_COLORS = ['#005BAC', '#3378BD', '#E31E24', '#5A6578', '#1B7F4B', '#B76E00'];
