const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Extract authorization payload parameter keys out of the network tracking request headers
  const headerString = req.header('Authorization');
  
  if (!headerString || !headerString.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Security execution block dropped. Bearer authorization payload missing.' });
  }

  const cleanTokenString = headerString.split(' ')[1];

  try {
    // Decrypt token signature mapping via system secure secret configuration keys
    const signaturePayload = jwt.verify(cleanTokenString, process.env.JWT_SECRET);
    
    // Bind current user reference attributes directly onto active request threads
    req.user = signaturePayload;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Cryptographic identity authorization validation failed.' });
  }
};