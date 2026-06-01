import LoginService from './LoginService';
import UserService from './UserService';

export { LoginService, UserService };

export default {
  install(app) {
    app.config.globalProperties.$LoginService = LoginService;
    app.config.globalProperties.$UserService = UserService;
  },
};
