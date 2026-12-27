/* Shared Firebase Web App configuration. Loaded before script.js on the admin page. */
(function initializeFirebaseConfig() {
  const config = {
    apiKey: 'AIzaSyB4NnyHcJUWDkCIzY2Rl2VrT7xuJw2zkaw',
    authDomain: 'verhovtseva-171f7.firebaseapp.com',
    projectId: 'verhovtseva-171f7',
    messagingSenderId: '282816522918',
    appId: '1:282816522918:web:aaf16ea29ac975b66ea267',
    measurementId: 'G-XSFH47P3PX'
  };

  window.FIREBASE_CONFIG = config;
  if (!window.firebase) {
    console.error('Firebase Compat SDK не загружен. Проверьте подключение firebase-app-compat.js.');
    return;
  }

  if (!window.firebase.apps.length) {
    window.firebase.initializeApp(config);
  }
})();
