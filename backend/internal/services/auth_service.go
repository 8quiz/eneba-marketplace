package services

import (
	"context"
	"errors"
	"net/mail"
	"strings"
	"unicode/utf8"

	"golang.org/x/crypto/bcrypt"

	"github.com/eneba-clone/backend/internal/apperr"
	"github.com/eneba-clone/backend/internal/auth"
	"github.com/eneba-clone/backend/internal/models"
	"github.com/eneba-clone/backend/internal/repository"
)

const (
	minPasswordLen = 8
	maxPasswordLen = 72
	maxNameLen     = 50
)

var dummyHash, _ = bcrypt.GenerateFromPassword([]byte("timing-guard-password"), bcrypt.DefaultCost)

type AuthService struct {
	users  *repository.UserRepo
	tokens *auth.Tokens
}

func NewAuthService(users *repository.UserRepo, tokens *auth.Tokens) *AuthService {
	return &AuthService{users: users, tokens: tokens}
}

func (s *AuthService) Register(ctx context.Context, email, password, displayName string) (*models.AuthResult, error) {
	email = strings.ToLower(strings.TrimSpace(email))
	if addr, err := mail.ParseAddress(email); err != nil || addr.Address != email {
		return nil, apperr.Invalid("invalid_email", "Please enter a valid email address.")
	}
	if len(password) < minPasswordLen || len(password) > maxPasswordLen {
		return nil, apperr.Invalid("invalid_password", "Password must be 8–72 characters long.")
	}
	displayName = strings.TrimSpace(displayName)
	if displayName == "" {
		displayName = strings.Split(email, "@")[0]
	}
	if utf8.RuneCountInString(displayName) > maxNameLen {
		return nil, apperr.Invalid("invalid_name", "Display name is too long.")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}
	user, err := s.users.Create(ctx, email, string(hash), displayName)
	if errors.Is(err, repository.ErrEmailTaken) {
		return nil, apperr.Conflict("email_taken", "An account with this email already exists.", nil)
	}
	if err != nil {
		return nil, err
	}
	return s.session(user)
}

func (s *AuthService) Login(ctx context.Context, email, password string) (*models.AuthResult, error) {
	user, err := s.users.GetByEmail(ctx, strings.ToLower(strings.TrimSpace(email)))
	if err != nil {
		return nil, err
	}
	badCredentials := apperr.Unauthorized("Incorrect email or password.")
	if user == nil {
		_ = bcrypt.CompareHashAndPassword(dummyHash, []byte(password))
		return nil, badCredentials
	}
	if bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(password)) != nil {
		return nil, badCredentials
	}
	return s.session(user)
}

func (s *AuthService) Me(ctx context.Context, userID int64) (*models.User, error) {
	user, err := s.users.GetByID(ctx, userID)
	if err != nil {
		return nil, err
	}
	if user == nil {
		return nil, apperr.Unauthorized("Account no longer exists.")
	}
	return user, nil
}

func (s *AuthService) session(user *models.User) (*models.AuthResult, error) {
	token, err := s.tokens.Issue(user.ID)
	if err != nil {
		return nil, err
	}
	return &models.AuthResult{Token: token, User: *user}, nil
}
