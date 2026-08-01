const crypto = require('crypto');

module.exports = {
  generateId: () => crypto.randomUUID(),
};
