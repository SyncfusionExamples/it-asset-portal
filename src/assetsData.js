const day = 24 * 60 * 60 * 1000;
const iso = (offset) => new Date(Date.now() + offset * day).toISOString().slice(0, 10);

export const assets = [
  { id: 1, name: 'Laptop A', type: 'Laptop', warrantyEnd: iso(10) },
  { id: 2, name: 'Server B', type: 'Server', warrantyEnd: iso(200) },
  { id: 3, name: 'Monitor C', type: 'Monitor', warrantyEnd: iso(-5) },
  { id: 4, name: 'Phone D', type: 'Phone', warrantyEnd: iso(30) },
  { id: 5, name: 'Printer E', type: 'Printer', warrantyEnd: null },
];
