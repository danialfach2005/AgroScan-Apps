package main

import (
	"fmt"
	"log"
	"os"
	"os/signal"
	"syscall"

	"agroscan-api/config"
	"agroscan-api/internal/database"
	"agroscan-api/internal/handler"
	"agroscan-api/internal/middleware"
	"agroscan-api/internal/repository"
	"agroscan-api/internal/service"
	jwtpkg "agroscan-api/pkg/jwt"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"
	"github.com/joho/godotenv"
)

func main() {
	// Load .env file (ignore error if not present, e.g. in Docker)
	_ = godotenv.Load()

	// Load configuration
	cfg := config.Load()

	// Connect to database
	db := database.Connect(cfg.Database)

	// Initialize JWT manager
	jwtManager := jwtpkg.NewManager(
		cfg.JWT.AccessSecret,
		cfg.JWT.RefreshSecret,
		cfg.JWT.AccessTTL,
		cfg.JWT.RefreshTTL,
	)

	// Initialize repositories
	userRepo := repository.NewUserRepository(db)
	weighRepo := repository.NewWeighRepository(db)
	sessionRepo := repository.NewSessionRepository(db)

	// Initialize services
	authService := service.NewAuthService(userRepo, jwtManager)
	weighService := service.NewWeighService(weighRepo, sessionRepo)
	userService := service.NewUserService(userRepo)

	// Initialize handlers
	authHandler := handler.NewAuthHandler(authService)
	weighHandler := handler.NewWeighHandler(weighService)
	userHandler := handler.NewUserHandler(userService)
	healthHandler := handler.NewHealthHandler()

	// Create Fiber app
	app := fiber.New(fiber.Config{
		ReadTimeout:  cfg.Server.ReadTimeout,
		WriteTimeout: cfg.Server.WriteTimeout,
		ErrorHandler: func(c *fiber.Ctx, err error) error {
			code := fiber.StatusInternalServerError
			if e, ok := err.(*fiber.Error); ok {
				code = e.Code
			}
			return c.Status(code).JSON(fiber.Map{
				"success": false,
				"error":   err.Error(),
			})
		},
	})

	// Global middleware
	app.Use(recover.New())
	app.Use(logger.New())
	app.Use(cors.New(middleware.CORSConfig()))

	// Routes
	api := app.Group("/api/v1")

	// Public routes
	api.Get("/ping", healthHandler.Ping)

	auth := api.Group("/auth")
	auth.Post("/register", authHandler.Register)
	auth.Post("/login", authHandler.Login)
	auth.Post("/refresh", authHandler.RefreshToken)

	// Protected routes
	protected := api.Group("", middleware.AuthRequired(jwtManager))

	users := protected.Group("/users")
	users.Get("/me", userHandler.GetProfile)
	users.Put("/me", userHandler.UpdateProfile)

	weigh := protected.Group("/weigh")
	weigh.Post("/records", weighHandler.CreateRecord)
	weigh.Get("/records", weighHandler.ListRecords)
	weigh.Get("/stats", weighHandler.GetDashboardStats)
	weigh.Post("/sessions", weighHandler.CreateSession)
	weigh.Get("/sessions/active", weighHandler.GetActiveSession)

	// Graceful shutdown
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)

	go func() {
		<-quit
		log.Println("Shutting down server...")
		if err := app.Shutdown(); err != nil {
			log.Fatalf("Server shutdown error: %v", err)
		}
	}()

	addr := fmt.Sprintf(":%s", cfg.Server.Port)
	log.Printf("🚀 AgroScan API running on %s", addr)
	if err := app.Listen(addr); err != nil {
		log.Fatalf("Server error: %v", err)
	}
}
