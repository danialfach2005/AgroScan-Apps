package handler

import (
	"agroscan-api/internal/middleware"
	"agroscan-api/internal/service"
	"agroscan-api/pkg/response"

	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"
)

type UserHandler struct {
	userService *service.UserService
}

func NewUserHandler(userService *service.UserService) *UserHandler {
	return &UserHandler{userService: userService}
}

func (h *UserHandler) GetProfile(c *fiber.Ctx) error {
	userID, ok := c.Locals(middleware.UserIDKey).(uuid.UUID)
	if !ok {
		return response.Unauthorized(c, "invalid user context")
	}

	user, err := h.userService.GetProfile(userID)
	if err != nil {
		return response.NotFound(c, "user not found")
	}

	return response.OK(c, "profile fetched", user)
}

func (h *UserHandler) UpdateProfile(c *fiber.Ctx) error {
	userID, ok := c.Locals(middleware.UserIDKey).(uuid.UUID)
	if !ok {
		return response.Unauthorized(c, "invalid user context")
	}

	var input service.UpdateProfileInput
	if err := c.BodyParser(&input); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	user, err := h.userService.UpdateProfile(userID, input)
	if err != nil {
		return response.InternalError(c, "failed to update profile")
	}

	return response.OK(c, "profile updated", user)
}
