import apiClient from '../apiConfig';

const LoginService = {
  login(email, password) {
    return apiClient.post('/auth/login', { email, password });
  },
};

export default LoginService;
