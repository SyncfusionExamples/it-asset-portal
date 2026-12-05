const offset = (days) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);

export const assets = [
  { id: 1, name: 'Dell Latitude 7440', type: 'Laptop', status: 'Active', warrantyEndDate: offset(5) },
  { id: 2, name: 'HP LaserJet Pro', type: 'Printer', status: 'Active', warrantyEndDate: offset(30) },
  { id: 3, name: 'Cisco Catalyst 9200', type: 'Network', status: 'Active', warrantyEndDate: offset(120) },
  { id: 4, name: 'Lenovo ThinkPad T14', type: 'Laptop', status: 'In repair', warrantyEndDate: offset(-10) },
  { id: 5, name: 'Dell UltraSharp U2723', type: 'Monitor', status: 'Active', warrantyEndDate: null },
];
