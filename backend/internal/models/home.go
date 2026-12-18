package models

type HomeBlock struct {
	Type       string `json:"type"`
	Title      string `json:"title"`
	Endpoint   string `json:"endpoint"`
	ViewAllURL string `json:"viewAllUrl"`
}

type HomeBlockData struct {
	Type       string `json:"type"`
	Title      string `json:"title"`
	ViewAllURL string `json:"viewAllUrl"`
	Items      any    `json:"items"`
}

type Banner struct {
	ID       int64  `json:"id"`
	Title    string `json:"title"`
	Subtitle string `json:"subtitle"`
	ImageURL string `json:"imageUrl"`
	ThumbURL string `json:"thumbUrl"`
	LinkURL  string `json:"linkUrl"`
}

type NavLink struct {
	ID    int64  `json:"id"`
	Label string `json:"label"`
	Icon  string `json:"icon"`
	Href  string `json:"href"`
}
