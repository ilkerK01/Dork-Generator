package domain

type DorkTemplate struct {
	Badge    string `json:"badge"`
	Scope    string `json:"scope"`
	Template string `json:"template"`
}

type Category struct {
	Key         string         `json:"key"`
	Name        string         `json:"name"`
	Description string         `json:"description"`
	Dorks       []DorkTemplate `json:"templates"`
	DorkCount   int            `json:"dorkCount"`
}

type GeneratedDork struct {
	Badge string `json:"badge"`
	Scope string `json:"scope"`
	Query string `json:"query"`
}