package handlers

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net/http"

	"github.com/eneba-clone/backend/internal/apperr"
)

const (
	maxBodyBytes       = 64 << 10
	statusClientClosed = 499
)

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(v); err != nil {
		log.Printf("write json: %v", err)
	}
}

func writeError(w http.ResponseWriter, err error) {
	if errors.Is(err, context.Canceled) {
		w.WriteHeader(statusClientClosed)
		return
	}
	appErr, ok := apperr.As(err)
	if !ok {
		log.Printf("internal error: %v", err)
		appErr = &apperr.Error{Code: "internal_error", Message: "Something went wrong. Please try again."}
	}
	writeJSON(w, statusFor(appErr.Kind), map[string]*apperr.Error{"error": appErr})
}

func statusFor(kind apperr.Kind) int {
	switch kind {
	case apperr.KindInvalid:
		return http.StatusBadRequest
	case apperr.KindUnauthorized:
		return http.StatusUnauthorized
	case apperr.KindPayment:
		return http.StatusPaymentRequired
	case apperr.KindNotFound:
		return http.StatusNotFound
	case apperr.KindConflict:
		return http.StatusConflict
	default:
		return http.StatusInternalServerError
	}
}

func decodeJSON(w http.ResponseWriter, r *http.Request, dst any) error {
	dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, maxBodyBytes))
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil {
		if errors.Is(err, io.EOF) {
			return apperr.Invalid("empty_body", "Request body is required.")
		}
		return apperr.Invalid("invalid_json", "Request body is not valid JSON: "+err.Error())
	}
	return nil
}
