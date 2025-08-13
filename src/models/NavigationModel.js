
class NavigationModel {
  constructor() {
    this.currentView = 'landing';
    this.history = ['landing'];
    this.params = {};
  }

  setView(view, params = {}) {
    if (this.currentView !== view) {
      this.history.push(this.currentView);
    }
    
    this.currentView = view;
    this.params = params;
  }
  
  goBack() {
    if (this.history.length > 1) {
      this.currentView = this.history.pop();
      this.params = {};
      return true;
    }
    return false;
  }

  getCurrentView() {
    return this.currentView;
  }
  
  getCurrentParams() {
    return this.params;
  }

  getHistory() {
    return [...this.history];
  }
  canGoBack() {
    return this.history.length > 1;
  }
  clearHistory() {
    this.history = [this.currentView];
  }

  isCurrentView(view) {
    return this.currentView === view;
  }

  getBreadcrumbs() {
    const breadcrumbMap = {
      'landing': 'Home',
      'login': 'Login',
      'signup': 'Sign Up',
      'skin-test': 'Skin Analysis',
      'simple-test': 'Simple Test',
      'deep-test': 'Deep Test',
      'results': 'Results',
      'learn-more': 'Learn More'
    };

    return [...this.history, this.currentView].map(view => ({
      view,
      title: breadcrumbMap[view] || view
    }));
  }
}

export default NavigationModel;
