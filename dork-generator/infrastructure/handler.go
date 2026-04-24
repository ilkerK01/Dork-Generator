package infrastructure

import (
	"dork-generator/application"
	"dork-generator/domain"
	"encoding/json"
	"net/http"
)

type Handler struct {
	usecase *application.UseCase
}

func NewHandler(usecase *application.UseCase) *Handler {
	return &Handler{usecase: usecase}
}

type GenerateRequest struct {
	Domain    string                `json:"domain"`
	Templates []domain.DorkTemplate `json:"templates"`
}

func (h *Handler) GetCategories(w http.ResponseWriter, r *http.Request) {
	categories := h.usecase.GetCategories()
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]interface{}{
		"categories": categories,
	})
}

func (h *Handler) GenerateDorks(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req GenerateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if req.Domain == "" {
		req.Domain = "target-domain.com"
	}

	dorks := h.usecase.GenerateDorks(req.Domain, req.Templates)

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]interface{}{
		"domain":     req.Domain,
		"totalCount": len(dorks),
		"dorks":      dorks,
	})
}

func (h *Handler) ExportCSV(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req GenerateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if req.Domain == "" {
		req.Domain = "target-domain.com"
	}

	csvContent := h.usecase.ExportCSV(req.Domain, req.Templates)

	w.Header().Set("Content-Type", "text/csv")
	w.Header().Set("Content-Disposition", "attachment; filename=\"dork_intelligence.csv\"")
	w.Write([]byte(csvContent))
}

func (h *Handler) RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/api/categories", h.GetCategories)
	mux.HandleFunc("/api/generate", h.GenerateDorks)
	mux.HandleFunc("/api/export", h.ExportCSV)
}