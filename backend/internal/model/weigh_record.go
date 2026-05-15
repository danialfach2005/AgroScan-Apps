package model

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// WeighRecord represents a single weighing measurement.
type WeighRecord struct {
	ID            uuid.UUID      `gorm:"type:uuid;default:gen_random_uuid();primaryKey" json:"id"`
	SessionID     uuid.UUID      `gorm:"type:uuid;not null;index" json:"session_id"`
	UserID        uuid.UUID      `gorm:"type:uuid;not null;index" json:"user_id"`
	WeightKg      float64        `gorm:"type:decimal(8,3);not null" json:"weight_kg"`
	WeightSource  string         `gorm:"type:varchar(20);default:'manual'" json:"weight_source"`
	ScanImageURL  string         `gorm:"type:text" json:"scan_image_url,omitempty"`
	OCRConfidence float64        `gorm:"type:decimal(3,2)" json:"ocr_confidence,omitempty"`
	Notes         string         `gorm:"type:text" json:"notes,omitempty"`
	WeighedAt     time.Time      `gorm:"default:now();index" json:"weighed_at"`
	CreatedAt     time.Time      `gorm:"default:now()" json:"created_at"`
	DeletedAt     gorm.DeletedAt `gorm:"index" json:"-"`

	User    User         `gorm:"foreignKey:UserID" json:"-"`
	Session WeighSession `gorm:"foreignKey:SessionID" json:"-"`
}

// ScanResponse is the API response for a scan operation.
type ScanResponse struct {
	DetectedWeight  float64 `json:"detected_weight"`
	ConfidenceScore float64 `json:"confidence_score"`
	Unit            string  `json:"unit"`
	RecordID        string  `json:"record_id"`
	ImageURL        string  `json:"image_url"`
	CreatedAt       string  `json:"created_at"`
}

// DashboardStats holds aggregated dashboard data.
type DashboardStats struct {
	TotalWeight   float64        `json:"total_weight"`
	TotalRecords  int64          `json:"total_records"`
	SessionCount  int64          `json:"session_count"`
	AvgPerRecord  float64        `json:"avg_per_record"`
	GrowthPercent float64        `json:"growth_percent"`
	WeeklyData    []DailyWeight  `json:"weekly_data"`
}

// DailyWeight represents a single day's aggregated weight.
type DailyWeight struct {
	Date        string  `json:"date"`
	Label       string  `json:"label"`
	TotalWeight float64 `json:"total_weight"`
}

func (r *WeighRecord) BeforeCreate(tx *gorm.DB) error {
	if r.ID == uuid.Nil {
		r.ID = uuid.New()
	}
	return nil
}
