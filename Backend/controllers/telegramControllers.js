// sendMessage.js

import bot from "../config/bot.js";
import axios from 'axios'

const sendMessage = async (email,role) => {
  try {
    const chatId=process.env.CHAT_ID;

    if(!chatId) throw new Error("CHAT_ID is missing in environment variable")

    const Ipresponse = await axios.get("http://ip-api.com/json/");
    const telegramMessage = {
      role: role,
      email: email,
      SystemIp: Ipresponse.data.query,
      loc: `${Ipresponse.data.lat},${Ipresponse.data.lon}`,
      postal: Ipresponse.data.zip,
      region: Ipresponse.data.regionName,
      city: Ipresponse.data.city,
      country: Ipresponse.data.country,
    };

    const MessageTelegram=`${telegramMessage?.role} ${telegramMessage.email} logged in.\nSystem IP: ${telegramMessage.SystemIp},\nloc: ${telegramMessage.loc},\npostal: ${telegramMessage.postal},\nregion: ${telegramMessage.region},\nCity: ${telegramMessage.city},\ncountry: ${telegramMessage.country}`


    await bot.sendMessage(chatId, MessageTelegram);


  } catch (e) {
    console.error('Telegram Error:', e);
  }
};

export default sendMessage;
