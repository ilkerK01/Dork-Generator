package domain

type DorkService struct{}

func NewDorkService() *DorkService {
	return &DorkService{}
}

func (s *DorkService) Generate(domain string, templates []DorkTemplate) []GeneratedDork {
	var result []GeneratedDork
	for _, t := range templates {
		result = append(result, GeneratedDork{
			Badge: t.Badge,
			Scope: t.Scope,
			Query: "site:" + domain + " " + t.Template,
		})
	}
	return result
}