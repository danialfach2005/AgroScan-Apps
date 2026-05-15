package service

import (
	"agroscan-api/internal/model"
	"agroscan-api/internal/repository"

	"github.com/google/uuid"
)

type WeighService struct {
	weighRepo   repository.WeighRepository
	sessionRepo repository.SessionRepository
}

func NewWeighService(weighRepo repository.WeighRepository, sessionRepo repository.SessionRepository) *WeighService {
	return &WeighService{
		weighRepo:   weighRepo,
		sessionRepo: sessionRepo,
	}
}

type CreateRecordInput struct {
	SessionID     uuid.UUID `json:"session_id"`
	WeightKg      float64   `json:"weight_kg"`
	WeightSource  string    `json:"weight_source"`
	ScanImageURL  string    `json:"scan_image_url"`
	OCRConfidence float64   `json:"ocr_confidence"`
	Notes         string    `json:"notes"`
}

func (s *WeighService) CreateRecord(userID uuid.UUID, input CreateRecordInput) (*model.WeighRecord, error) {
	record := &model.WeighRecord{
		SessionID:     input.SessionID,
		UserID:        userID,
		WeightKg:      input.WeightKg,
		WeightSource:  input.WeightSource,
		ScanImageURL:  input.ScanImageURL,
		OCRConfidence: input.OCRConfidence,
		Notes:         input.Notes,
	}

	if err := s.weighRepo.CreateRecord(record); err != nil {
		return nil, err
	}
	return record, nil
}

type PaginationParams struct {
	Page  int `json:"page"`
	Limit int `json:"limit"`
}

type PaginatedRecords struct {
	Records []model.WeighRecord `json:"records"`
	Total   int64               `json:"total"`
	Page    int                 `json:"page"`
	Limit   int                 `json:"limit"`
}

func (s *WeighService) ListRecords(userID uuid.UUID, params PaginationParams) (*PaginatedRecords, error) {
	if params.Limit <= 0 {
		params.Limit = 20
	}
	if params.Page <= 0 {
		params.Page = 1
	}
	offset := (params.Page - 1) * params.Limit

	records, total, err := s.weighRepo.FindRecordsByUser(userID, params.Limit, offset)
	if err != nil {
		return nil, err
	}

	return &PaginatedRecords{
		Records: records,
		Total:   total,
		Page:    params.Page,
		Limit:   params.Limit,
	}, nil
}

func (s *WeighService) GetDashboardStats(userID uuid.UUID) (*model.DashboardStats, error) {
	return s.weighRepo.GetDashboardStats(userID)
}

// Session management

type CreateSessionInput struct {
	FarmerName string  `json:"farmer_name"`
	Commodity  string  `json:"commodity"`
	PricePerKg float64 `json:"price_per_kg"`
}

func (s *WeighService) CreateSession(userID uuid.UUID, input CreateSessionInput) (*model.WeighSession, error) {
	session := &model.WeighSession{
		UserID:     userID,
		FarmerName: input.FarmerName,
		Commodity:  input.Commodity,
		PricePerKg: input.PricePerKg,
	}

	if err := s.sessionRepo.Create(session); err != nil {
		return nil, err
	}
	return session, nil
}

func (s *WeighService) GetActiveSession(userID uuid.UUID) (*model.WeighSession, error) {
	return s.sessionRepo.FindActiveByUser(userID)
}
