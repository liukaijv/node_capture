let nodeCapture = require("./index.js")

// 测试
nodeCapture.takeScreenshot().then(result => {
    console.log(result)
}, e => {
    console.error(e)
})
