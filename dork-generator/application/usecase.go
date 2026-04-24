package application

import (
	"dork-generator/domain"
	"fmt"
	"strings"
)

type Repository interface {
	GetCategories() []domain.Category
}

type UseCase struct {
	repo    Repository
	service *domain.DorkService
}

func NewUseCase(repo Repository, service *domain.DorkService) *UseCase {
	return &UseCase{repo: repo, service: service}
}

func (u *UseCase) GetCategories() []domain.Category {
	return u.repo.GetCategories()
}

func (u *UseCase) GenerateDorks(targetDomain string, templates []domain.DorkTemplate) []domain.GeneratedDork {
	return u.service.Generate(targetDomain, templates)
}

func (u *UseCase) ExportCSV(targetDomain string, templates []domain.DorkTemplate) string {
	dorks := u.GenerateDorks(targetDomain, templates)
	var sb strings.Builder
	sb.WriteString("Category,Scope,Dork\n")
	for _, d := range dorks {
		query := strings.ReplaceAll(d.Query, "\"", "\"\"")
		sb.WriteString(fmt.Sprintf("\"%s\",\"%s\",\"%s\"\n", d.Badge, d.Scope, query))
	}
	return sb.String()
}