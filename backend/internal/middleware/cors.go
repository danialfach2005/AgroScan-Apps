package middleware

import "github.com/gofiber/fiber/v2/middleware/cors"

// CORSConfig returns a CORS middleware configured for mobile app development.
func CORSConfig() cors.Config {
	return cors.Config{
		AllowOrigins: "*",
		AllowMethods: "GET,POST,PUT,DELETE,PATCH,OPTIONS",
		AllowHeaders: "Origin,Content-Type,Accept,Authorization",
	}
}
