import React, { useState } from 'react';
import { login } from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await login(formData);
      localStorage.setItem('token', data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <input name="email" onChange={onChange} placeholder="Email" />
      <input name="password" type="password" onChange={onChange} placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
};
export default Login;