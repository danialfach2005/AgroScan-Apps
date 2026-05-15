package handler

import (
	"strconv"

	"agroscan-api/internal/middleware"
	"agroscan-api/internal/service"
	"agroscan-api/pkg/response"

	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"
)

type WeighHandler struct {
	weighService *service.WeighService
}

func NewWeighHandler(weighService *service.WeighService) *WeighHandler {
	return &WeighHandler{weighService: weighService}
}

func (h *WeighHandler) CreateRecord(c *fiber.Ctx) error {
	userID, ok := c.Locals(middleware.UserIDKey).(uuid.UUID)
	if !ok {
		return response.Unauthorized(c, "invalid user context")
	}

	var input service.CreateRecordInput
	if err := c.BodyParser(&input); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	if input.WeightKg <= 0 {
		return response.BadRequest(c, "weight_kg must be positive")
	}

	record, err := h.weighService.CreateRecord(userID, input)
	if err != nil {
		return response.InternalError(c, "failed to create record")
	}

	return response.Created(c, "record created", record)
}

func (h *WeighHandler) ListRecords(c *fiber.Ctx) error {
	userID, ok := c.Locals(middleware.UserIDKey).(uuid.UUID)
	if !ok {
		return response.Unauthorized(c, "invalid user context")
	}

	page, _ := strconv.Atoi(c.Query("page", "1"))
	limit, _ := strconv.Atoi(c.Query("limit", "20"))

	result, err := h.weighService.ListRecords(userID, service.PaginationParams{
		Page:  page,
		Limit: limit,
	})
	if err != nil {
		return response.InternalError(c, "failed to fetch records")
	}

	return response.OK(c, "records fetched", result)
}

func (h *WeighHandler) GetDashboardStats(c *fiber.Ctx) error {
	userID, ok := c.Locals(middleware.UserIDKey).(uuid.UUID)
	if !ok {
		return response.Unauthorized(c, "invalid user context")
	}

	stats, err := h.weighService.GetDashboardStats(userID)
	if err != nil {
		return response.InternalError(c, "failed to fetch stats")
	}

	return response.OK(c, "stats fetched", stats)
}

func (h *WeighHandler) CreateSession(c *fiber.Ctx) error {
	userID, ok := c.Locals(middleware.UserIDKey).(uuid.UUID)
	if !ok {
		return response.Unauthorized(c, "invalid user context")
	}

	var input service.CreateSessionInput
	if err := c.BodyParser(&input); err != nil {
		return response.BadRequest(c, "invalid request body")
	}

	if input.FarmerName == "" || input.Commodity == "" {
		return response.BadRequest(c, "farmer_name and commodity are required")
	}

	session, err := h.weighService.CreateSession(userID, input)
	if err != nil {
		return response.InternalError(c, "failed to create session")
	}

	return response.Created(c, "session created", session)
}

func (h *WeighHandler) GetActiveSession(c *fiber.Ctx) error {
	userID, ok := c.Locals(middleware.UserIDKey).(uuid.UUID)
	if !ok {
		return response.Unauthorized(c, "invalid user context")
	}

	session, err := h.weighService.GetActiveSession(userID)
	if err != nil {
		return response.OK(c, "no active session", nil)
	}

	return response.OK(c, "active session found", session)
}
