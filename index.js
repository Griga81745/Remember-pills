const fs = require("fs")
const axios = require("axios");
const URL_API_ANILIB = `https://api.anilibria.tv/v3/title/schedule`;
const https = require("https");


let sendObj = {};
let readListOfReleaseTEST = [""];
let data;
let indexObjList = 0;
let iterationTime = 0;
let got_CHAT_ID = [];
let read_CHAT_ID = []



function delay(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}


async function sendMessage () {
    const TELEGRAM_API = "8553794050:AAEnzoyyf7HvbXUcko5adxhzUhTN62k-R7I"; // release bot
    // const TELEGRAM_API = ""; //test bot
    try {
        await delay(1000); // Задержка перед отправкой каждого сообщения

        async function sendPhoto(){
            try {
                await axios.post(`https://api.telegram.org/bot${TELEGRAM_API}/sendPhoto`, {
                    chat_id: "8342714628",
                    photo: `https://cataas.com/cat`
                }, {
                    httpsAgent: new https.Agent({rejectUnauthorized: false})
                });
            }catch (error){
                if (error.response.status === 403){
                    console.log("Bot was blocked or something else err code:" + error.response.status + " Chat Id:" +itemChatId)
                }else {
                    console.log("Something went wrong in sendPhoto:", error);
                }
            }
        }await sendPhoto()

        async function sendName(){
            try {
                await axios.post(`https://api.telegram.org/bot${TELEGRAM_API}/sendMessage`, {
                    chat_id: "8342714628",
                    text: "Выпей таблы"
                }, {
                    httpsAgent: new https.Agent({rejectUnauthorized: false})
                });
            }catch (error){
                if (error.response.status === 403){
                    console.log("Bot was blocked or something else err code:" + error.response.status + " Chat Id:" +itemChatId)
                }else {
                    console.log("Something went wrong in sendPhoto:", error);
                }
            }
        }await sendName()
    } catch (error) {
        console.log("Something went wrong", error)
    }
}

async function counterIteration() {
    try {
        console.log("Итерация №", iterationTime)
    } catch (error) {
        console.log("Something went wrong", error)
    }
}


async function main() {
    try {
        sendObj = {};
        indexObjList = 0;
        got_CHAT_ID = [];
        await sendMessage();
        await counterIteration();
        iterationTime++
    }catch (error){
        console.log("Something went wrong (main)", error)
    }
}

(async function (){
    while (true){
        const now = new Date();
        const currentHour = now.getHours(); // Получаем текущий час (0-23)
        const currentMinutes = now.getMinutes(); // Получаем минуты (0-59)
        if (currentHour >= 12 && currentMinutes >= 00) {
            await main();
        }
        if (currentHour >= 9 && currentMinutes >= 0) {
            await main();
        }
        // await delay(3600000)
        await delay(60000)
    }
})()
