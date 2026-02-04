import { RouteInfo } from './vertical-menu.metadata';

//Sidebar menu Routes and data
export const ROUTES: RouteInfo[] = [
  { path: '/auth/home', title: 'Home', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1 },
  { path: '/auth/dashboard', title: 'Dashboard', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'dashboard' },
  { path: '/auth/user-master', title: 'User Master', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'user_master' },
  { path: '/auth/customer-master', title: 'Customer Master', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'customer_master' },
  { path: '/auth/order-master', title: 'Order Master', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'order_master' },
  { path: '/auth/challan-list', title: 'Challan List', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'challan_list' },
  { path: '/auth/outstanding', title: 'Outstanding Master', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'outstanding_master' },
  { path: '/auth/stock-master/MH', title: 'Stock Master - MH', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'stock_master' },
  { path: '/auth/stock-master/GJ', title: 'Stock Master - GJ', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'stock_master' },
  { path: '/auth/upload-stocks', title: 'Upload Stock', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'upload_stock' },
  { path: '/auth/option-master', title: 'Option Master', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'option_master' },
  { path: '/auth/search-history', title: 'Search History', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'search_history' },
  { path: '/auth/search-report', title: 'Search Report', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'search_report' },
  { path: '/auth/push-notification', title: 'Push Notification', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'push_notification' },
  { path: '/auth/search-size', title: 'Search Size', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'search_size' },
  { path: '/auth/product-group', title: 'Product Group', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'product_group' },
  { path: '/auth/quality-master', title: 'Quality Master', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'quality_master' },
  { path: '/auth/find-nearestsize', title: 'Find Nearest Size', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'find_nearestsize' },
  { path: '/auth/orders', title: 'Orders', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'orders' },
  { path: '/auth/challans', title: 'Challans', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'challans' },
  { path: '/auth/outstandings', title: 'Outstandings', icon: 'ft-arrow-right', class: '', badge: '', badgeClass: '', isExternalLink: false, submenu: [], userLevelAccess: 1, menu_key: 'outstandings' }

];
