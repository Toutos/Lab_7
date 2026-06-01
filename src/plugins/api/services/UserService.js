import apiClient from '../apiConfig';

const UserService = {
  getUsers() {
    return apiClient.get('/users');
  },

  getCurrentUser(recordId) {
    return apiClient.get(`/users/current/${recordId}`);
  },
};

export default UserService;
