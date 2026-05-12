package model

import (
	"time"
	"github.com/google/uuid"
)

// WeighRecord merepresentasikan catatan berat hewan
type WeighRecord struct {
	ID             uuid.UUID `gorm:"type:uuid;default:gen_random_uuid();primaryKey" json:"id"`
	AnimalID       uuid.UUID `gorm:"type:uuid;not null;index" json:"animal_id"`
	UserID         uuid.UUID `gorm:"type:uuid;index" json:"user_id"` // Jika setiap record terkait user
	WeightKg       float64   `gorm:"type:decimal(8,3);not null" json:"weight_kg"`
	WeightSource   string    `gorm:"type:varchar(20);default:'manual'" json:"weight_source"` // 'manual' atau 'scan'
	ScanImageURL   string    `gorm:"type:text" json:"scan_image_url,omitempty"`
	OCRConfidence  float64   `gorm:"type:decimal(3,2)" json:"ocr_confidence,omitempty"`
	Notes          string    `gorm:"type:text" json:"notes,omitempty"`
	WeighedAt      time.Time `gorm:"default:now();index" json:"weighed_at"`
	CreatedAt      time.Time `gorm:"default:now()" json:"created_at"`
}

type ScanResponse struct {
	DetectedWeight  float64 `json:"detected_weight"`
	ConfidenceScore float64 `json:"confidence_score"`
	Unit            string  `json:"unit"`
	RecordID        string  `json:"record_id"`
	ImageURL        string  `json:"image_url"`
	CreatedAt       string  `json:"created_at"`
}
