let spawn = require("child_process").spawn;
let fs = require("fs")
let path = require("path")

// 文件转base64
const fileToBase64 = async (filePath) => {
    return new Promise((resolve, reject) => {
        // 读取文件二进制数据
        fs.readFile(filePath, (err, data) => {
            if (err) {
                reject(new Error(`读取文件失败：${filePath}`));
                return;
            }
            const base64 = data.toString('base64');
            // 删除文件
            fs.rmSync(filePath, {force: true})
            resolve(base64);
        });
    });
}

// 截图
const screenShot = async (filePath) => {
    return new Promise((resolve, reject) => {
        let child = spawn(path.join(__dirname, 'ScreenCapture.exe'), ['--cap:fullscreen', '--path:"' + filePath + '"']);
        child.on("close", (code) => {
            // 其它情况为截图失败
            if (code !== 8) {
                reject(new Error("截取失败"))
                return;
            }
            try {
                // 转成base64
                resolve(fileToBase64(filePath))
            } catch (e) {
                reject(e)
            }
        });
    });
}

// 对外的接口
const nodeCapture = {
    takeScreenshot: () => {
        let filePath = path.join(__dirname, Date.now() + ".png")
        return screenShot(filePath);
    }

}

module.exports = nodeCapture;



