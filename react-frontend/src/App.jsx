import { useEffect, useState } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  const laravelUrl = import.meta.env.VITE_LARAVEL_API_URL || 'http://localhost:8000/api';
  const nodeUrl = import.meta.env.VITE_NODE_API_URL || 'http://localhost:3001/api';

  useEffect(() => {
    fetch(laravelUrl + '/users')
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error('Lỗi Laravel API:', err));

    fetch(nodeUrl + '/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error('Lỗi Node API:', err));
  }, []);

  return (
    <div style={{ padding: '24px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Hệ thống Microservices - Lab 8-9</h1>

      <h2>1. Danh sách Users (Từ Laravel 13 + MySQL)</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name} - {u.email}</li>
        ))}
      </ul>

      <h2>2. Danh sách Products (Từ Node.js 26 + MySQL)</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.name} - {Number(p.price).toLocaleString('vi-VN')} VNĐ</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
