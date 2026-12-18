package apperr

import "errors"

type Kind int

const (
	KindInvalid Kind = iota + 1
	KindUnauthorized
	KindNotFound
	KindConflict
	KindPayment
)

type Error struct {
	Kind    Kind   `json:"-"`
	Code    string `json:"code"`
	Message string `json:"message"`
	Details any    `json:"details,omitempty"`
}

func (e *Error) Error() string { return e.Code + ": " + e.Message }

func As(err error) (*Error, bool) {
	var target *Error
	ok := errors.As(err, &target)
	return target, ok
}

func Invalid(code, msg string) *Error { return &Error{Kind: KindInvalid, Code: code, Message: msg} }

func Unauthorized(msg string) *Error {
	return &Error{Kind: KindUnauthorized, Code: "unauthorized", Message: msg}
}

func NotFound(msg string) *Error { return &Error{Kind: KindNotFound, Code: "not_found", Message: msg} }

func Conflict(code, msg string, details any) *Error {
	return &Error{Kind: KindConflict, Code: code, Message: msg, Details: details}
}

func PaymentDeclined(msg string) *Error {
	return &Error{Kind: KindPayment, Code: "payment_declined", Message: msg}
}
