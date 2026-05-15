package service

import (
	"errors"

	"agroscan-api/internal/model"
	"agroscan-api/internal/repository"
	"agroscan-api/pkg/hash"
	jwtpkg "agroscan-api/pkg/jwt"

	"gorm.io/gorm"
)

var (
	ErrEmailTaken       = errors.New("email already registered")
	ErrInvalidCredential = errors.New("invalid email or password")
	ErrUserNotFound     = errors.New("user not found")
)

type AuthService struct {
	userRepo   repository.UserRepository
	jwtManager *jwtpkg.Manager
}

func NewAuthService(userRepo repository.UserRepository, jwtManager *jwtpkg.Manager) *AuthService {
	return &AuthService{
		userRepo:   userRepo,
		jwtManager: jwtManager,
	}
}

type RegisterInput struct {
	Email    string `json:"email"`
	Password string `json:"password"`
	FullName string `json:"full_name"`
	Phone    string `json:"phone"`
}

type LoginInput struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

type AuthResponse struct {
	User  model.User       `json:"user"`
	Token jwtpkg.TokenPair `json:"token"`
}

func (s *AuthService) Register(input RegisterInput) (*AuthResponse, error) {
	// Check if email already exists
	existing, _ := s.userRepo.FindByEmail(input.Email)
	if existing != nil {
		return nil, ErrEmailTaken
	}

	// Hash password
	hashed, err := hash.Generate(input.Password)
	if err != nil {
		return nil, err
	}

	user := &model.User{
		Email:        input.Email,
		PasswordHash: hashed,
		FullName:     input.FullName,
		Phone:        input.Phone,
	}

	if err := s.userRepo.Create(user); err != nil {
		return nil, err
	}

	// Generate token pair
	tokenPair, err := s.jwtManager.GenerateTokenPair(user.ID)
	if err != nil {
		return nil, err
	}

	return &AuthResponse{User: *user, Token: *tokenPair}, nil
}

func (s *AuthService) Login(input LoginInput) (*AuthResponse, error) {
	user, err := s.userRepo.FindByEmail(input.Email)
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrInvalidCredential
		}
		return nil, err
	}

	if !hash.Compare(user.PasswordHash, input.Password) {
		return nil, ErrInvalidCredential
	}

	tokenPair, err := s.jwtManager.GenerateTokenPair(user.ID)
	if err != nil {
		return nil, err
	}

	return &AuthResponse{User: *user, Token: *tokenPair}, nil
}

func (s *AuthService) RefreshToken(refreshToken string) (*jwtpkg.TokenPair, error) {
	claims, err := s.jwtManager.ValidateRefreshToken(refreshToken)
	if err != nil {
		return nil, err
	}

	// Verify user still exists
	_, err = s.userRepo.FindByID(claims.UserID)
	if err != nil {
		return nil, ErrUserNotFound
	}

	return s.jwtManager.GenerateTokenPair(claims.UserID)
}
