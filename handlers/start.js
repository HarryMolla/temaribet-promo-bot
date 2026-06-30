const keyboard = require("../keyboards/welcomeKeyboard");

module.exports = (bot) => {

    bot.start((ctx) => {

        ctx.reply(

`👋 Welcome!

Complete these two steps to unlock your promo code.

📺 Step 1
Subscribe to our YouTube channel.

📢 Step 2
Join our Telegram channel.

When you've completed both steps, press:

🎁 Claim Promo Code`,

keyboard

        );

    });

};