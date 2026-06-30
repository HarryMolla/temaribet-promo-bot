const { Markup } = require("telegraf");

module.exports = Markup.inlineKeyboard([

    [
        Markup.button.url(
            "📺 Subscribe on YouTube",
            process.env.YOUTUBE_URL
        )
    ],

    [
        Markup.button.url(
            "📢 Join Telegram Channel",
            `https://t.me/${process.env.CHANNEL_USERNAME}`
        )
    ],

    [
        Markup.button.callback(
            "🎁 Claim Promo Code",
            "claim_promo"
        )
    ]

]);