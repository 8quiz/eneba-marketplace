package models

type User struct {
	ID           int64  `json:"id"`
	Email        string `json:"email"`
	DisplayName  string `json:"displayName"`
	CreatedAt    string `json:"createdAt"`
	PasswordHash string `json:"-"`
}

type AuthResult struct {
	Token string `json:"token"`
	User  User   `json:"user"`
}
