package repository

import (
	"agroscan-api/internal/model"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type SessionRepository interface {
	Create(session *model.WeighSession) error
	FindByID(id uuid.UUID) (*model.WeighSession, error)
	FindActiveByUser(userID uuid.UUID) (*model.WeighSession, error)
	FindByUser(userID uuid.UUID, limit, offset int) ([]model.WeighSession, int64, error)
	Update(session *model.WeighSession) error
}

type sessionRepository struct {
	db *gorm.DB
}

func NewSessionRepository(db *gorm.DB) SessionRepository {
	return &sessionRepository{db: db}
}

func (r *sessionRepository) Create(session *model.WeighSession) error {
	return r.db.Create(session).Error
}

func (r *sessionRepository) FindByID(id uuid.UUID) (*model.WeighSession, error) {
	var session model.WeighSession
	if err := r.db.Preload("Records").First(&session, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &session, nil
}

func (r *sessionRepository) FindActiveByUser(userID uuid.UUID) (*model.WeighSession, error) {
	var session model.WeighSession
	err := r.db.Where("user_id = ? AND ended_at IS NULL", userID).
		Order("started_at DESC").
		First(&session).Error
	if err != nil {
		return nil, err
	}
	return &session, nil
}

func (r *sessionRepository) FindByUser(userID uuid.UUID, limit, offset int) ([]model.WeighSession, int64, error) {
	var sessions []model.WeighSession
	var total int64

	r.db.Model(&model.WeighSession{}).Where("user_id = ?", userID).Count(&total)

	err := r.db.Where("user_id = ?", userID).
		Order("started_at DESC").
		Limit(limit).
		Offset(offset).
		Find(&sessions).Error

	return sessions, total, err
}

func (r *sessionRepository) Update(session *model.WeighSession) error {
	return r.db.Save(session).Error
}
