
import UserModel from '../models/UserModel.js';
import NavigationModel from '../models/NavigationModel.js';

class AppController {
  constructor() {
    this.userModel = new UserModel();
    this.navigationModel = new NavigationModel();
    this.subscribers = [];
    this.loading = false;
    this.error = null;
  }

 
  subscribe(callback) {
    this.subscribers.push(callback);
  }

 
  unsubscribe(callback) {
    this.subscribers = this.subscribers.filter(sub => sub !== callback);
  }

 
  notify() {
    this.subscribers.forEach(callback => {
      try {
        callback(this.getState());
      } catch (error) {
        console.error('Error in subscriber callback:', error);
      }
    });
  }

 
  getState() {
    return {
      currentView: this.navigationModel.getCurrentView(),
      currentUser: this.userModel.getCurrentUser(),
      loading: this.loading,
      error: this.error,
      canGoBack: this.navigationModel.canGoBack(),
      params: this.navigationModel.getCurrentParams()
    };
  }

 
  navigateTo(view, params = {}) {
    try {
      this.clearError();
      this.navigationModel.setView(view, params);
      this.notify();
    } catch (error) {
      this.setError('Navigation failed: ' + error.message);
    }
  }

 
  goBack() {
    try {
      this.clearError();
      const success = this.navigationModel.goBack();
      if (success) {
        this.notify();
      }
      return success;
    } catch (error) {
      this.setError('Navigation failed: ' + error.message);
      return false;
    }
  }

 
  getCurrentView() {
    return this.navigationModel.getCurrentView();
  }


  async registerUser(userData) {
    try {
      this.setLoading(true);
      this.clearError();

      if (!userData.name || !userData.email || !userData.password) {
        throw new Error('Please fill in all required fields');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userData.email)) {
        throw new Error('Please enter a valid email address');
      }

      if (userData.password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }

      const user = this.userModel.createUser(userData);
      this.setLoading(false);
      this.notify();
      return user;
    } catch (error) {
      this.setError(error.message);
      this.setLoading(false);
      throw error;
    }
  }

 
  async loginUser(email, password) {
    try {
      this.setLoading(true);
      this.clearError();

      if (!email || !password) {
        throw new Error('Please enter both email and password');
      }

      const user = this.userModel.login(email, password);
      if (!user) {
        throw new Error('Invalid email or password');
      }

      this.setLoading(false);
      this.notify();
      return user;
    } catch (error) {
      this.setError(error.message);
      this.setLoading(false);
      throw error;
    }
  }


  logoutUser() {
    try {
      this.clearError();
      this.userModel.logout();
      this.navigateTo('landing');
    } catch (error) {
      this.setError('Logout failed: ' + error.message);
    }
  }

  getCurrentUser() {
    return this.userModel.getCurrentUser();
  }

  isUserLoggedIn() {
    return this.userModel.isLoggedIn();
  }

  startSkinTest(testType) {
    try {
      this.clearError();
      
      if (testType === 'simple') {
        this.navigateTo('simple-test');
      } else if (testType === 'deep') {
        this.navigateTo('deep-test');
      } else {
        throw new Error('Invalid test type');
      }
    } catch (error) {
      this.setError('Failed to start test: ' + error.message);
    }
  }

  saveSkinTestResult(testResult) {
    try {
      this.clearError();
      
      if (this.userModel.isLoggedIn()) {
        this.userModel.addSkinTestResult(testResult);
      }
      
      this.navigateTo('results', { result: testResult });
    } catch (error) {
      this.setError('Failed to save test result: ' + error.message);
    }
  }

  setLoading(loading) {
    this.loading = loading;
    this.notify();
  }

  setError(error) {
    this.error = error;
    this.loading = false;
    this.notify();
  }

  clearError() {
    this.error = null;
    this.notify();
  }

  isLoading() {
    return this.loading;
  }

 
  getError() {
    return this.error;
  }


  getAppStats() {
    return {
      totalUsers: this.userModel.users.length,
      isUserLoggedIn: this.userModel.isLoggedIn(),
      currentView: this.navigationModel.getCurrentView(),
      navigationHistory: this.navigationModel.getHistory()
    };
  }

  reset() {
    this.userModel = new UserModel();
    this.navigationModel = new NavigationModel();
    this.loading = false;
    this.error = null;
    this.notify();
  }
}

export default AppController;
