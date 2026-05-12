package main

import (
	"log"

	"github.com/gin-gonic/gin"
	// "ternak-scan-api/internal/handler" // Di-uncomment jika module sudah di-setup
)

// Mock handler (sama dengan di internal/handler/scan_handler.go untuk sementara bisa dilink langsung)
// func ScanImage(c *gin.Context) { ... }

func main() {
	r := gin.Default()

	// Middleware basic
	r.Use(gin.Logger())
	r.Use(gin.Recovery())

	// API Routes V1
	v1 := r.Group("/api/v1")
	{
		// Health Check
		v1.GET("/ping", func(c *gin.Context) {
			c.JSON(200, gin.H{"message": "pong"})
		})

		// Weighing routes
		weigh := v1.Group("/weigh")
		{
			// Endpoint Utama: Scan OCR
			// weigh.POST("/scan", handler.ScanImage)
			weigh.POST("/scan", func(c *gin.Context) {
				c.JSON(200, gin.H{
					"detected_weight":  2.35,
					"confidence_score": 0.94,
					"unit":            "kg",
					"record_id":       "mock-uuid",
					"message":         "Handler is configured!",
				})
			})
		}
	}

	log.Println("Server running on port 8080...")
	r.Run(":8080")
}
