package services

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"slices"
	"strings"

	"github.com/eneba-clone/backend/internal/apperr"
)

type PaymentRequest struct {
	Method      string `json:"method"`
	Simulate    string `json:"simulate,omitempty"`
	AmountCents int64  `json:"-"`
}

type PaymentReceipt struct {
	Reference string
}

type PaymentProvider interface {
	Charge(ctx context.Context, req PaymentRequest) (PaymentReceipt, error)
}

var paymentMethods = []string{"card", "paypal", "crypto", "apple_pay", "google_pay", "wallet"}

type SimulatedPayments struct{}

func (SimulatedPayments) Charge(_ context.Context, req PaymentRequest) (PaymentReceipt, error) {
	if !slices.Contains(paymentMethods, req.Method) {
		return PaymentReceipt{}, apperr.Invalid("invalid_payment_method",
			"Payment method must be one of: "+strings.Join(paymentMethods, ", ")+".")
	}
	if req.AmountCents <= 0 {
		return PaymentReceipt{}, apperr.Invalid("invalid_amount", "Nothing to pay for.")
	}
	if req.Simulate == "decline" {
		return PaymentReceipt{}, apperr.PaymentDeclined("Your payment was declined (simulated). No money was taken.")
	}

	buf := make([]byte, 6)
	_, _ = rand.Read(buf)
	return PaymentReceipt{Reference: "SIM-" + hex.EncodeToString(buf)}, nil
}
