package hash

import "golang.org/x/crypto/bcrypt"

const cost = 12

// Generate creates a bcrypt hash from a plain-text password.
func Generate(password string) (string, error) {
	bytes, err := bcrypt.GenerateFromPassword([]byte(password), cost)
	if err != nil {
		return "", err
	}
	return string(bytes), nil
}

// Compare checks if a plain-text password matches a bcrypt hash.
func Compare(hashedPassword, password string) bool {
	return bcrypt.CompareHashAndPassword([]byte(hashedPassword), []byte(password)) == nil
}
