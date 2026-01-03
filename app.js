const {Telegraf} =require('telegraf')
const dotenv=require('dotenv')
dotenv.config()
const bot=new Telegraf(process.env.APIKEY)
bot.start((ctx)=>{ctx.reply('hello im kle bot')})
bot.command('kle',(ctx)=>{ctx.reply('kle offers BCA with 100%')})

bot.command('link',(ctx)=>{ctx.replyWithHTML(`<a>http://www.klescpdds.edu.in/</a>`)})

bot.command('location',(ctx)=>{
 ctx.replyWithLocation(16.386,75.114)
})

bot.command('meme',async (ctx)=>{
     await ctx.replyWithAnimation('https://media1.tenor.com/m/lfBjppSi6KkAAAAd/upendra-ayyo.gif')
    })
bot.launch();