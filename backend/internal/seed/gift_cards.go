package seed

var (
	coverSteam      = enebaImage("cd7b069788375466eed5.png")
	coverPSN        = enebaImage("9b35a9095c42fb593f03.png")
	coverXbox       = enebaImage("77b7dedacd3c7ea3e236.png")
	coverAmazon     = enebaImage("b34a62d9280dade2c509.jpg")
	coverRazer      = enebaImage("b721adc382bb3ce76050.jpg")
	coverApple      = enebaImage("df0f2019dda2a609d853.jpg")
	coverNetflix    = enebaImage("f6c924f69ce1880d4871.jpg")
	coverGooglePlay = enebaImage("1d5652ff6ea9987478bd.jpg")
	coverAirbnb     = enebaImage("f59c2924addcb4d15505.jpg")
	coverTinder     = enebaImage("2f87a42bf58afffb3271.jpg")
	coverSpotify    = enebaImage("68975c5f67d732bdfdde.jpg")
	coverIkea       = enebaImage("eb771c181d1471af4430.jpg")
	coverUberEats   = enebaImage("08fa95d176182a0db516.jpg")
	coverZalando    = enebaImage("77fa31f48440d2d42bc8.jpg")
	coverBinance    = enebaImage("83af06dd953c92ec8c7f.jpg")
	coverDiscord    = enebaImage("d5aa9555bbaabee23ba8.jpg")
	coverUber       = enebaImage("a8985b12c954e315a616.jpg")
	coverBitnovo    = enebaImage("7da134f2c901f74e6f4c.jpg")
)

const (
	gaming = "gaming-gift-cards"
	egift  = "egift-cards"
	emoney = "e-money"
)

func giftCards() []productSeed {
	list := []cardInfo{
		{"Steam Wallet Gift Card 10 EUR Steam Key EUROPE", gaming, "Steam", "EUROPE", coverSteam, 1000, 95, "steam wallet top up",
			"Add 10 EUR to your Steam Wallet. Works for Steam accounts that use EUR as their wallet currency."},
		{"Steam Wallet Gift Card 20 EUR Steam Key EUROPE", gaming, "Steam", "EUROPE", coverSteam, 2000, 97, "steam wallet top up",
			"Add 20 EUR to your Steam Wallet and spend it on games, DLC and in-game items."},
		{"Steam Wallet Gift Card 50 EUR Steam Key EUROPE", gaming, "Steam", "EUROPE", coverSteam, 5000, 80, "steam wallet top up",
			"Add 50 EUR to your Steam Wallet: the perfect gift for any PC gamer."},
		{"PlayStation Network Card 20 EUR PSN Key EUROPE", gaming, "PSN", "EUROPE", coverPSN, 2000, 88, "psn playstation store wallet",
			"Top up your PlayStation Store wallet with 20 EUR for games, add-ons and subscriptions."},
		{"PlayStation Network Card 50 EUR PSN Key EUROPE", gaming, "PSN", "EUROPE", coverPSN, 5000, 76, "psn playstation store wallet",
			"Top up your PlayStation Store wallet with 50 EUR."},
		{"Xbox Gift Card 25 EUR Xbox Live Key EUROPE", gaming, "Xbox", "EUROPE", coverXbox, 2500, 74, "xbox live microsoft store",
			"Add 25 EUR to your Microsoft account for games, apps and Game Pass on Xbox and Windows."},
		{"Razer Gold Gift Card 10 USD Key GLOBAL", gaming, "Razer Gold", "GLOBAL", coverRazer, 930, 60, "razer gold pin",
			"Razer Gold credits for thousands of games and in-game purchases worldwide."},
		{"Discord Nitro 1 Month Key GLOBAL", gaming, "Discord", "GLOBAL", coverDiscord, 999, 70, "nitro discord subscription",
			"One month of Discord Nitro: bigger uploads, HD streaming, custom emoji everywhere and 2 server boosts."},
		{"Amazon Gift Card 25 EUR Key GERMANY", egift, "Other", "GERMANY", coverAmazon, 2500, 85, "amazon de voucher",
			"Redeemable on amazon.de for millions of items. Only for Amazon Germany accounts."},
		{"Apple Gift Card 25 EUR Key EUROPE", egift, "Other", "EUROPE", coverApple, 2500, 77, "itunes app store icloud",
			"Use it for apps, games, music, iCloud+ and more across the Apple ecosystem."},
		{"Netflix Gift Card 25 EUR Key EUROPE", egift, "Other", "EUROPE", coverNetflix, 2500, 79, "netflix subscription",
			"Pay for your Netflix subscription with no credit card required."},
		{"Google Play Gift Card 15 EUR Key EUROPE", egift, "Other", "EUROPE", coverGooglePlay, 1500, 73, "google play android",
			"Credit for apps, games, movies and books on Google Play."},
		{"Spotify Premium 3 Months Key EUROPE", egift, "Other", "EUROPE", coverSpotify, 3297, 81, "spotify premium music",
			"Three months of ad-free music, offline listening and unlimited skips."},
		{"Airbnb Gift Card 50 USD Key NORTH AMERICA", egift, "Other", "NORTH AMERICA", coverAirbnb, 4650, 55, "airbnb travel stay",
			"Credit towards stays and experiences on Airbnb (US accounts)."},
		{"IKEA Gift Card 50 EUR Key GERMANY", egift, "Other", "GERMANY", coverIkea, 5000, 50, "ikea furniture",
			"Spend it on furniture and home accessories in IKEA Germany stores and online."},
		{"Uber Eats Gift Card 25 EUR Key EUROPE", egift, "Other", "EUROPE", coverUberEats, 2500, 62, "ubereats food delivery",
			"Order food from your favourite restaurants with Uber Eats credit."},
		{"Uber Gift Card 25 GBP Key UNITED KINGDOM", egift, "Other", "UNITED KINGDOM", coverUber, 2900, 52, "uber rides taxi",
			"Credit for Uber rides and Uber Eats orders in the United Kingdom."},
		{"Zalando Gift Card 25 EUR Key GERMANY", egift, "Other", "GERMANY", coverZalando, 2500, 54, "zalando fashion clothes",
			"Shop shoes, fashion and beauty on Zalando Germany."},
		{"Tinder Gold 1 Month Key GLOBAL", egift, "Other", "GLOBAL", coverTinder, 1499, 48, "tinder gold subscription",
			"One month of Tinder Gold: see who likes you, unlimited likes and more."},
		{"Binance Gift Card 50 USDT Key GLOBAL", emoney, "Other", "GLOBAL", coverBinance, 4700, 58, "binance crypto usdt",
			"A crypto voucher worth 50 USDT, redeemable to your Binance account."},
		{"Bitnovo Gift Card 50 EUR Key EUROPE", emoney, "Other", "EUROPE", coverBitnovo, 5000, 45, "bitnovo crypto bitcoin",
			"Buy Bitcoin and other cryptocurrencies with a 50 EUR Bitnovo voucher."},
	}
	out := make([]productSeed, len(list))
	for i, c := range list {
		out[i] = c.seed()
	}
	return out
}
