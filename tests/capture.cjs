// Optional walkthrough capture. OUTPUT_DIR must be an existing directory.
const {chromium}=require("playwright");
const {pathToFileURL}=require("node:url");
const path=require("node:path");
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.EDGE_PATH||"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"});
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 await page.goto(pathToFileURL(path.resolve(__dirname,"../index.html")).href);
 const shot=async n=>page.screenshot({path:path.join(process.env.OUTPUT_DIR,n+".png")});
 const go=async n=>page.locator('[data-page="'+n+'"]').click();
 await shot("01-overview");
 await go("assistant");await page.getByRole("button",{name:"Sleep routine"}).click();await shot("02-assistant");
 await go("insights");await shot("03-insights");
 await go("wellness");await page.locator("#focus").selectOption("activity");await shot("04-wellness");
 await go("reminders");await shot("05-reminders");
 await go("review");await page.locator("#ack").check();await page.locator("#mark").click();await shot("06-review");
 await browser.close();
})().catch(e=>{console.error(e);process.exitCode=1});
