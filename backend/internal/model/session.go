package model

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// WeighSession represents a weighing session (e.g., a day of work for a specific farmer/commodity).
type WeighSession struct {
	ID         uuid.UUID      `gorm:"type:uuid;default:gen_random_uuid();primaryKey" json:"id"`
	UserID     uuid.UUID      `gorm:"type:uuid;not null;index" json:"user_id"`
	FarmerName string         `gorm:"type:varchar(255);not null" json:"farmer_name"`
	Commodity  string         `gorm:"type:varchar(100);not null" json:"commodity"`
	PricePerKg float64        `gorm:"type:decimal(12,2);default:0" json:"price_per_kg"`
	StartedAt  time.Time      `gorm:"default:now()" json:"started_at"`
	EndedAt    *time.Time     `json:"ended_at,omitempty"`
	CreatedAt  time.Time      `gorm:"default:now()" json:"created_at"`
	DeletedAt  gorm.DeletedAt `gorm:"index" json:"-"`

	User    User          `gorm:"foreignKey:UserID" json:"-"`
	Records []WeighRecord `gorm:"foreignKey:SessionID" json:"records,omitempty"`
}

func (s *WeighSession) BeforeCreate(tx *gorm.DB) error {
	if s.ID == uuid.Nil {
		s.ID = uuid.New()
	}
	return nil
}
