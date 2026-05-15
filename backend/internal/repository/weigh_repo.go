package repository

import (
	"time"

	"agroscan-api/internal/model"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type WeighRepository interface {
	CreateRecord(record *model.WeighRecord) error
	FindRecordsByUser(userID uuid.UUID, limit, offset int) ([]model.WeighRecord, int64, error)
	FindRecordByID(id uuid.UUID) (*model.WeighRecord, error)
	GetDashboardStats(userID uuid.UUID) (*model.DashboardStats, error)
}

type weighRepository struct {
	db *gorm.DB
}

func NewWeighRepository(db *gorm.DB) WeighRepository {
	return &weighRepository{db: db}
}

func (r *weighRepository) CreateRecord(record *model.WeighRecord) error {
	return r.db.Create(record).Error
}

func (r *weighRepository) FindRecordsByUser(userID uuid.UUID, limit, offset int) ([]model.WeighRecord, int64, error) {
	var records []model.WeighRecord
	var total int64

	r.db.Model(&model.WeighRecord{}).Where("user_id = ?", userID).Count(&total)

	err := r.db.Where("user_id = ?", userID).
		Order("weighed_at DESC").
		Limit(limit).
		Offset(offset).
		Find(&records).Error

	return records, total, err
}

func (r *weighRepository) FindRecordByID(id uuid.UUID) (*model.WeighRecord, error) {
	var record model.WeighRecord
	if err := r.db.First(&record, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &record, nil
}

func (r *weighRepository) GetDashboardStats(userID uuid.UUID) (*model.DashboardStats, error) {
	stats := &model.DashboardStats{}

	// Total weight and record count for today
	today := time.Now().Truncate(24 * time.Hour)
	r.db.Model(&model.WeighRecord{}).
		Where("user_id = ? AND weighed_at >= ?", userID, today).
		Select("COALESCE(SUM(weight_kg), 0) as total_weight, COUNT(*) as total_records").
		Row().Scan(&stats.TotalWeight, &stats.TotalRecords)

	// Session count today
	r.db.Model(&model.WeighSession{}).
		Where("user_id = ? AND started_at >= ?", userID, today).
		Count(&stats.SessionCount)

	// Average weight per record
	if stats.TotalRecords > 0 {
		stats.AvgPerRecord = stats.TotalWeight / float64(stats.TotalRecords)
	}

	// Weekly data (last 7 days)
	weekAgo := time.Now().AddDate(0, 0, -6).Truncate(24 * time.Hour)
	days := []string{"Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"}

	var dailyRows []struct {
		Date        time.Time
		TotalWeight float64
	}
	r.db.Model(&model.WeighRecord{}).
		Where("user_id = ? AND weighed_at >= ?", userID, weekAgo).
		Select("DATE(weighed_at) as date, COALESCE(SUM(weight_kg), 0) as total_weight").
		Group("DATE(weighed_at)").
		Order("date ASC").
		Scan(&dailyRows)

	dailyMap := make(map[string]float64)
	for _, row := range dailyRows {
		dailyMap[row.Date.Format("2006-01-02")] = row.TotalWeight
	}

	for i := 0; i < 7; i++ {
		d := weekAgo.AddDate(0, 0, i)
		dateStr := d.Format("2006-01-02")
		dayIdx := int(d.Weekday())
		stats.WeeklyData = append(stats.WeeklyData, model.DailyWeight{
			Date:        dateStr,
			Label:       days[dayIdx],
			TotalWeight: dailyMap[dateStr],
		})
	}

	// Growth percent vs yesterday
	yesterday := today.AddDate(0, 0, -1)
	var yesterdayWeight float64
	r.db.Model(&model.WeighRecord{}).
		Where("user_id = ? AND weighed_at >= ? AND weighed_at < ?", userID, yesterday, today).
		Select("COALESCE(SUM(weight_kg), 0)").
		Row().Scan(&yesterdayWeight)

	if yesterdayWeight > 0 {
		stats.GrowthPercent = ((stats.TotalWeight - yesterdayWeight) / yesterdayWeight) * 100
	}

	return stats, nil
}
