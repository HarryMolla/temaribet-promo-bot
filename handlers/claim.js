const checkMembership = require("../services/telegram");

module.exports = (bot) => {

    bot.action("claim_promo", async (ctx) => {

        const joined = await checkMembership(
            bot,
            ctx.from.id
        );

        if (!joined) {

            return ctx.reply(
                "❌ Please join our Telegram channel first, then press 'Claim Promo Code' again."
            );

        }

const { Markup } = require("telegraf");

return ctx.reply(

`🎉 Congratulations!

Here is your promo code:

🎁 ${process.env.PROMO_CODE}

Click the button below to use your promo code on Temari Bet.`,

Markup.inlineKeyboard([
    [
        Markup.button.url(
            "🌐 Use Promo Code",
            "https://www.temaribet.net/"
        )
    ]
])

);

    });

};