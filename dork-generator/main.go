package main

import (
	"dork-generator/application"
	"dork-generator/domain"
	"dork-generator/infrastructure"
	"embed"
	"fmt"
	"io/fs"
	"log"
	"net"
	"net/http"

	"github.com/zserge/lorca"
)

//go:embed web/*
var webFiles embed.FS

func main() {
	service := domain.NewDorkService()
	repo := infrastructure.NewRepository()
	usecase := application.NewUseCase(repo, service)
	handler := infrastructure.NewHandler(usecase)

	mux := http.NewServeMux()
	handler.RegisterRoutes(mux)

	webContent, err := fs.Sub(webFiles, "web")
	if err != nil {
		log.Fatal(err)
	}
	fs := http.FileServer(http.FS(webContent))
	mux.Handle("/", fs)

	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		log.Fatal(err)
	}
	defer ln.Close()

	go func() {
		log.Printf("Dork Generator Backend running on http://%s", ln.Addr())
		http.Serve(ln, mux)
	}()

	ui, err := lorca.New(fmt.Sprintf("http://%s", ln.Addr()), "", 1150, 800, "--remote-allow-origins=*")
	if err != nil {
		log.Fatal("Lorca UI başlatılamadı (Sistemde Chrome/Edge yüklü olmalıdır): ", err)
	}
	defer ui.Close()

	<-ui.Done()
}