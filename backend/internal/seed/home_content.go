package seed

import (
	"context"
	"database/sql"
	"fmt"
)

const sliderArt = "https://slider.eneba.games/"

var banners = []struct{ title, subtitle, art, link string }{
	{"Elf-approved Cashback", "Up to 26% cashback on games, gift cards and top-ups",
		sliderArt + "oQxKTumZQtxF7xhXeBgPzF4OIJmmQkrtYX1U8Dp-dpc.jpg", "/store?sort=price_asc"},
	{"Surfshark VPN for €0.03", "Get Surfshark and stay private online",
		sliderArt + "OFGFhyBUHgN4auSHOHjT35LwPWcCfvDCZ3Lf5u69nWA.jpg", "/store?category=egift-cards"},
	{"The Game Awards: The best of the best", "Buy the most celebrated games of the year",
		sliderArt + "7mY8sogiVGC7CSrM93e8_YFaDLZJ136nAQrj59u_HwI.jpg", "/store?category=games"},
	{"24 Days of Deals", "A new offer every day until Christmas",
		sliderArt + "14GOejMvayJekxKhuG92uBwVR-w-FOd_erB5uPSs0ow.jpg", "/store?category=games&sort=price_asc"},
}

var navLinks = []struct{ label, icon, href string }{
	{"Games", "gamepad-2", "/store?category=games"},
	{"Gaming eCards", "credit-card", "/store?category=gaming-gift-cards"},
	{"eGift Cards", "gift", "/store?category=egift-cards"},
	{"E-money", "wallet", "/store?category=e-money"},
	{"Steam", "flame", "/store?platform=Steam"},
	{"Steam Gift Cards", "wallet-cards", "/store?category=gaming-gift-cards&platform=Steam"},
	{"PSN", "gamepad", "/store?platform=PSN"},
	{"Xbox", "joystick", "/store?platform=Xbox"},
	{"EA FC", "trophy", "/store?q=fc+25"},
	{"Amazon", "shopping-bag", "/store?q=amazon"},
	{"Apple", "apple", "/store?q=apple"},
	{"Google Play", "play", "/store?q=google+play"},
	{"Spotify", "music", "/store?q=spotify"},
	{"Netflix", "clapperboard", "/store?q=netflix"},
	{"Cheap Games", "badge-percent", "/store?category=games&maxPrice=20&sort=price_asc"},
}

var homeBlocks = []struct {
	blockType, title string
	limit            int
	viewAll          string
}{
	{"hero-banner", "Featured", 4, ""},
	{"category-nav", "Categories", 20, ""},
	{"best-sellers", "Best sellers", 10, "/store?sort=popular"},
	{"trending-deals", "Trending deals", 10, "/store?category=games&sort=price_asc"},
	{"gift-cards", "Popular gift cards", 10, "/store?category=gaming-gift-cards"},
}

func insertHomeContent(ctx context.Context, tx *sql.Tx) error {
	for i, b := range banners {
		if _, err := tx.ExecContext(ctx, `INSERT INTO banners (title, subtitle, image_url, thumb_url, link_url, position)
			VALUES (?, ?, ?, ?, ?, ?)`, b.title, b.subtitle, b.art, b.art, b.link, i); err != nil {
			return fmt.Errorf("insert banner: %w", err)
		}
	}
	for i, l := range navLinks {
		if _, err := tx.ExecContext(ctx, `INSERT INTO nav_links (label, icon, href, position)
			VALUES (?, ?, ?, ?)`, l.label, l.icon, l.href, i); err != nil {
			return fmt.Errorf("insert nav link: %w", err)
		}
	}
	for i, b := range homeBlocks {
		if _, err := tx.ExecContext(ctx, `INSERT INTO home_blocks (type, title, position, item_limit, view_all_url)
			VALUES (?, ?, ?, ?, ?)`, b.blockType, b.title, i, b.limit, b.viewAll); err != nil {
			return fmt.Errorf("insert home block: %w", err)
		}
	}
	return nil
}
