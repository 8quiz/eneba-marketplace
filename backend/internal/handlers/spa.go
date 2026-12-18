package handlers

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

func spaHandler(staticDir string) http.HandlerFunc {
	files := http.FileServer(http.Dir(staticDir))
	index := filepath.Join(staticDir, "index.html")

	return func(w http.ResponseWriter, r *http.Request) {
		clean := filepath.Clean("/" + strings.TrimPrefix(r.URL.Path, "/"))
		path := filepath.Join(staticDir, clean)
		if info, err := os.Stat(path); err == nil && !info.IsDir() {
			if strings.HasPrefix(clean, string(filepath.Separator)+"assets") {
				w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
			}
			files.ServeHTTP(w, r)
			return
		}
		http.ServeFile(w, r, index)
	}
}
