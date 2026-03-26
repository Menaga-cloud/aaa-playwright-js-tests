const fs = require('fs');
const path = require('path');

const loadCredentials = () => {
  const credentialsPath = path.join(__dirname, 'credentials.json');
  const raw = fs.readFileSync(credentialsPath, 'utf8');
  return JSON.parse(raw);
};

const getCredentials = (userType = 'standard_user') => {
  const creds = loadCredentials();
  return creds[userType] || creds['standard_user'];
};

module.exports = { loadCredentials, getCredentials };
