const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await authService.login({ email, password });
    const token = res.data?.token || res.token;
    const role = res.data?.role || res.role || 'SAVER';

    if (token) {
      localStorage.setItem('token', token);
    }
    if (role) {
      localStorage.setItem('role', role);
    }

    dispatch(loginSuccess({ token, role, email, ...res.data }));
  } catch (err) {
    console.error(err);
  }
};