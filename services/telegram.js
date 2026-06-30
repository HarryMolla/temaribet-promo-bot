module.exports = async function checkMembership(bot, userId) {

    try {

        const member = await bot.telegram.getChatMember(
            process.env.CHANNEL_ID,
            userId
        );

        return [
            "member",
            "administrator",
            "creator"
        ].includes(member.status);

    } catch (error) {

        console.log(error);

        return false;

    }

}