package middleware

import (
	"strings"

	jwtpkg "agroscan-api/pkg/jwt"
	"agroscan-api/pkg/response"

	"github.com/gofiber/fiber/v2"
)

const UserIDKey = "user_id"

// AuthRequired validates JWT access tokens from the Authorization header.
func AuthRequired(jwtManager *jwtpkg.Manager) fiber.Handler {
	return func(c *fiber.Ctx) error {
		authHeader := c.Get("Authorization")
		if authHeader == "" {
			return response.Unauthorized(c, "missing authorization header")
		}

		parts := strings.SplitN(authHeader, " ", 2)
		if len(parts) != 2 || strings.ToLower(parts[0]) != "bearer" {
			return response.Unauthorized(c, "invalid authorization format")
		}

		claims, err := jwtManager.ValidateAccessToken(parts[1])
		if err != nil {
			return response.Unauthorized(c, "invalid or expired token")
		}

		c.Locals(UserIDKey, claims.UserID)
		return c.Next()
	}
}
