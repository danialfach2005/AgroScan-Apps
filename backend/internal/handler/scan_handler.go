package handler

import (
	"fmt"
	"net/http"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	// "ternak-scan-api/internal/model"  // Will be uncommented when module is fully set up
)

// ScanImage meng-handle upload foto dari React Native untuk di-scan
func ScanImage(c *gin.Context) {
	file, err := c.FormFile("image")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Gambar tidak ditemukan dalam request"})
		return
	}

	ext := strings.ToLower(filepath.Ext(file.Filename))
	if ext != ".jpg" && ext != ".jpeg" && ext != ".png" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Format file tidak didukung. Gunakan JPG atau PNG."})
		return
	}

	animalIDStr := c.PostForm("animal_id")

	detectedText := "Berat: 2.350 KG"
	
	re := regexp.MustCompile(`\d+[.,]?\d*`)
	match := re.FindString(detectedText)
	
	var detectedWeight float64 = 0
	if match != "" {
		normalizedStr := strings.Replace(match, ",", ".", 1)
		if parsed, err := strconv.ParseFloat(normalizedStr, 64); err == nil {
			detectedWeight = parsed
		}
	}
	
	confidenceScore := 0.94 

	var recordID = uuid.New().String()
	fmt.Printf("File %s uploaded for animal %s. Detected: %f\n", file.Filename, animalIDStr, detectedWeight)

	c.JSON(http.StatusOK, gin.H{
		"detected_weight":  detectedWeight,
		"confidence_score": confidenceScore,
		"unit":            "kg",
		"record_id":       recordID,
		"image_url":       "https://mock-minio-url.local/scan.jpg",
		"created_at":      time.Now().Format(time.RFC3339),
	})
}
