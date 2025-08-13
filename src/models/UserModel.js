
class UserModel {
  constructor() {
    this.users = [];
    this.currentUser = null;
  }

  createUser(userData) {
    if (this.users.find(user => user.email === userData.email)) {
      throw new Error('Email already exists');
    }

    const user = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password, 
      dateOfBirth: userData.dateOfBirth,
      createdAt: new Date(),
      skinHistory: [],
      preferences: {}
    };

    this.users.push(user);
    return user;
  }


  login(email, password) {
    const user = this.users.find(u => 
      u.email === email && u.password === password
    );
    
    if (user) {
      this.currentUser = user;
      return user;
    }
    return null;
  }

  logout() {
    this.currentUser = null;
  }


  getCurrentUser() {
    return this.currentUser;
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  updateUserProfile(updates) {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    Object.assign(this.currentUser, updates);
    return this.currentUser;
  }

  addSkinTestResult(testResult) {
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }

    this.currentUser.skinHistory.push({
      id: Date.now(),
      result: testResult,
      timestamp: new Date()
    });
  }

  getSkinHistory() {
    if (!this.currentUser) {
      return [];
    }
    return this.currentUser.skinHistory;
  }
}

export default UserModel;
