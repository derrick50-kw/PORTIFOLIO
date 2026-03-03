// Simple rate limiter middleware (without external dependencies)
export const rateLimiter = (options = {}) => {
  const { 
    windowMs = 15 * 60 * 1000, // 15 minutes
    maxRequests = 100,
    message = 'Too many requests from this IP, please try again later.'
  } = options

  const requests = new Map()

  // Cleanup old entries periodically
  setInterval(() => {
    const now = Date.now()
    for (const [key, value] of requests.entries()) {
      if (now - value.timestamp > windowMs) {
        requests.delete(key)
      }
    }
  }, windowMs)

  return (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress || 'unknown'
    const now = Date.now()
    
    let clientData = requests.get(ip)
    
    if (!clientData) {
      clientData = { 
        count: 1, 
        timestamp: now,
        resetTime: now + windowMs
      }
      requests.set(ip, clientData)
    } else {
      // Reset if window has passed
      if (now - clientData.timestamp > windowMs) {
        clientData.count = 1
        clientData.timestamp = now
        clientData.resetTime = now + windowMs
      } else {
        clientData.count++
      }
    }

    // Set rate limit headers
    res.set({
      'X-RateLimit-Limit': maxRequests,
      'X-RateLimit-Remaining': Math.max(0, maxRequests - clientData.count),
      'X-RateLimit-Reset': Math.ceil(clientData.resetTime / 1000)
    })

    if (clientData.count > maxRequests) {
      return res.status(429).json({ 
        message,
        retryAfter: Math.ceil((clientData.resetTime - now) / 1000)
      })
    }

    next()
  }
}

// Stricter rate limiter for auth endpoints
export const authRateLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5, // 5 attempts
  message: 'Too many login attempts, please try again later.'
})

// Contact form rate limiter
export const contactRateLimiter = rateLimiter({
  windowMs: 60 * 60 * 1000, // 1 hour
  maxRequests: 3, // 3 messages per hour
  message: 'Too many messages sent, please try again later.'
})
