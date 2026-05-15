package handler

import (
	"agroscan-api/internal/service"
	"agroscan-api/pkg/response"

	"github.com/gofiber/fiber/v2"
)

type AuthHandler struct {
	authService *service.AuthService
}

func NewAuthHandler(authService *service.AuthService) *AuthHandler {
	return &AuthHandler{authService: authService}
}

func (h *AuthHandler) Register(c *fiber.Ctx) error {
	var input service.RegisterInput
	if err := c.BodyParser(&input); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	if input.Email == "" || input.Password == "" || input.FullName == "" {
		return response.BadRequest(c, "email, password, and full_name are required")
	}

	if len(input.Password) < 8 {
		return response.BadRequest(c, "password must be at least 8 characters")
	}

	result, err := h.authService.Register(input)
	if err != nil {
		if err == service.ErrEmailTaken {
			return response.BadRequest(c, err.Error())
		}
		return response.InternalError(c, "registration failed")
	}

	return response.Created(c, "registration successful", result)
}

func (h *AuthHandler) Login(c *fiber.Ctx) error {
	var input service.LoginInput
	if err := c.BodyParser(&input); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	if input.Email == "" || input.Password == "" {
		return response.BadRequest(c, "email and password are required")
	}

	result, err := h.authService.Login(input)
	if err != nil {
		if err == service.ErrInvalidCredential {
			return response.Unauthorized(c, err.Error())
		}
		return response.InternalError(c, "login failed")
	}

	return response.OK(c, "login successful", result)
}

func (h *AuthHandler) RefreshToken(c *fiber.Ctx) error {
	var body struct {
		RefreshToken string `json:"refresh_token"`
	}
	if err := c.BodyParser(&body); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	if body.RefreshToken == "" {
		return response.BadRequest(c, "refresh_token is required")
	}

	tokenPair, err := h.authService.RefreshToken(body.RefreshToken)
	if err != nil {
		return response.Unauthorized(c, "invalid or expired refresh token")
	}

	return response.OK(c, "token refreshed", tokenPair)
}
