package infrastructure

import "dork-generator/domain"

type Repository struct {
	categories []domain.Category
}

func NewRepository() *Repository {
	repo := &Repository{}
	repo.loadData()
	return repo
}

func (r *Repository) loadData() {
	fileDiscovery := []domain.DorkTemplate{
		{Badge: "SENSITIVE DOCS", Scope: "Google/Bing", Template: `filetype:pdf "confidential" | "internal use only"`},
		{Badge: "CONFIG FILES", Scope: "Global", Template: `filetype:env | filetype:cfg | filetype:conf "password"`},
		{Badge: "BACKUP FILES", Scope: "Deep Web", Template: `filetype:bak | filetype:old | filetype:backup`},
		{Badge: "LOG FILES", Scope: "Server Logs", Template: `filetype:log "error" | "warning" | "fatal"`},
	}

	dbAnalytics := []domain.DorkTemplate{
		{Badge: "DB CONFIG", Scope: "Exposed Servers", Template: `extension:sql | extension:dbf | extension:mdb`},
		{Badge: "SQL DUMPS", Scope: "Global", Template: `filetype:sql "INSERT INTO" | "CREATE TABLE"`},
		{Badge: "DB PANELS", Scope: "Admin Panels", Template: `inurl:phpmyadmin | inurl:adminer | inurl:dbadmin`},
		{Badge: "CREDENTIALS", Scope: "Leaked Data", Template: `filetype:sql "password" | "passwd" | "credentials"`},
	}

	loginPortals := []domain.DorkTemplate{
		{Badge: "AUTH PANELS", Scope: "Global", Template: `inurl:login | inurl:admin | inurl:user`},
		{Badge: "VPN PORTALS", Scope: "Corporate", Template: `inurl:vpn | inurl:remote | inurl:gateway "login"`},
		{Badge: "SSO PANELS", Scope: "Enterprise", Template: `inurl:sso | inurl:auth | inurl:oauth "sign in"`},
		{Badge: "ADMIN PAGES", Scope: "Web Apps", Template: `intitle:"admin panel" | intitle:"dashboard" inurl:admin`},
	}

	indexing := []domain.DorkTemplate{
		{Badge: "WEB SERVER ERROR", Scope: "Indexing", Template: `"index of /" + "apache"`},
		{Badge: "DIR LISTING", Scope: "Open Dirs", Template: `intitle:"index of" "parent directory"`},
		{Badge: "OPEN FOLDERS", Scope: "File Servers", Template: `intitle:"index of" inurl:/pub | inurl:/shared`},
		{Badge: "EXPOSED PATHS", Scope: "Web Roots", Template: `"index of /" + "server at"`},
	}

	r.categories = []domain.Category{
		{Key: "fileDiscovery", Name: "File Discovery", Description: "Exposes publicly accessible configuration files, backups, and documentation.", DorkCount: len(fileDiscovery), Dorks: fileDiscovery},
		{Key: "dbAnalytics", Name: "DB Analytics", Description: "Targets SQL dumps, database logs, and administrative interfaces.", DorkCount: len(dbAnalytics), Dorks: dbAnalytics},
		{Key: "loginPortals", Name: "Login Portals", Description: "Identifies authentication gateways, VPN entry points, and SSO panels.", DorkCount: len(loginPortals), Dorks: loginPortals},
		{Key: "indexing", Name: "Indexing", Description: "Locates directory listings and unprotected web server paths.", DorkCount: len(indexing), Dorks: indexing},
	}
}

func (r *Repository) GetCategories() []domain.Category {
	return r.categories
}