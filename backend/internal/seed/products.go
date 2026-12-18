package seed

import "fmt"

type productSeed struct {
	Name, Kind, Category, Platform, Region, Cover string
	Description, Developer, Publisher, Release    string
	Keywords                                      string
	MSRP                                          int64
	Popularity                                    int
}

func steamCover(appID int) string {
	return fmt.Sprintf("https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/%d/library_600x900.jpg", appID)
}

func enebaImage(file string) string { return "https://static.eneba.games/" + file }

type gameInfo struct {
	name, platform, region string
	appID                  int
	msrp                   int64
	popularity             int
	developer, publisher   string
	release, keywords      string
	description            string
}

func (g gameInfo) seed() productSeed {
	return productSeed{
		Name: g.name, Kind: "game", Category: "games", Platform: g.platform, Region: g.region,
		Cover: steamCover(g.appID), Description: g.description, Developer: g.developer,
		Publisher: g.publisher, Release: g.release, Keywords: g.keywords, MSRP: g.msrp, Popularity: g.popularity,
	}
}

type cardInfo struct {
	name, category, platform, region, cover string
	msrp                                    int64
	popularity                              int
	keywords, description                   string
}

func (c cardInfo) seed() productSeed {
	return productSeed{
		Name: c.name, Kind: "gift_card", Category: c.category, Platform: c.platform, Region: c.region,
		Cover: c.cover, Description: c.description, Keywords: c.keywords, MSRP: c.msrp, Popularity: c.popularity,
	}
}
