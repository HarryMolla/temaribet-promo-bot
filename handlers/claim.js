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

        return ctx.reply(

`🎉 Congratulations!

Here is your promo code:

${process.env.PROMO_CODE}

Thank you for joining!`

        );

    });

};