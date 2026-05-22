export const formatDate = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const formatDateTime = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

export const getStatusColor = (status) => {
  const colors = { pending: 'badge-pending', active: 'badge-active', closed: 'badge-closed', rejected: 'badge-rejected', hearing: 'badge-hearing', 'under-investigation': 'badge-active', registered: 'badge-pending', 'chargesheet-filed': 'badge-hearing', scheduled: 'badge-pending', completed: 'badge-closed', postponed: 'badge-rejected', cancelled: 'badge-rejected' };
  return colors[status] || 'badge-pending';
};

export const getPriorityColor = (priority) => {
  const colors = { low: 'text-green-500', medium: 'text-yellow-500', high: 'text-orange-500', urgent: 'text-red-500' };
  return colors[priority] || 'text-gray-500';
};

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const CASE_TYPES = [
  { value: 'criminal', label: 'Criminal' },
  { value: 'civil', label: 'Civil' },
  { value: 'family', label: 'Family' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'constitutional', label: 'Constitutional' },
  { value: 'other', label: 'Other' },
];

export const CASE_STATUSES = [
  { value: 'pending', label: 'Pending' },
  { value: 'active', label: 'Active' },
  { value: 'hearing', label: 'In Hearing' },
  { value: 'closed', label: 'Closed' },
  { value: 'rejected', label: 'Rejected' },
];
