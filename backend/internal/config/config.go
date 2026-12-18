package config

import (
	"log"
	"os"
	"strings"
)

type Config struct {
	Port        string
	DBPath      string
	JWTSecret   string
	CORSOrigins []string
	StaticDir   string
}

const devSecret = "dev-only-secret-change-me"

func Load() Config {
	cfg := Config{
		Port:        getenv("PORT", "8080"),
		DBPath:      getenv("DB_PATH", "data/eneba.db"),
		JWTSecret:   getenv("JWT_SECRET", devSecret),
		CORSOrigins: splitList(getenv("CORS_ORIGINS", "http://localhost:5173")),
		StaticDir:   os.Getenv("STATIC_DIR"),
	}
	if cfg.JWTSecret == devSecret {
		log.Println("WARNING: JWT_SECRET not set, using insecure development secret")
	}
	return cfg
}

func getenv(key, fallback string) string {
	if value, ok := os.LookupEnv(key); ok && value != "" {
		return value
	}
	return fallback
}

func splitList(raw string) []string {
	var out []string
	for _, part := range strings.Split(raw, ",") {
		if trimmed := strings.TrimSpace(part); trimmed != "" {
			out = append(out, trimmed)
		}
	}
	return out
}
