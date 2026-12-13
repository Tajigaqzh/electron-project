import { BrowserWindow, app } from "electron";
import { join } from "node:path";
import * as process from "node:process";
// electron/main.ts
function createWindow() {
	const win = new BrowserWindow({
		width: 800,
		height: 600,
		webPreferences: { preload: join(import.meta.dirname, "preload.cjs") }
	});
	if (process.env.VITE_DEV_SERVER_URL) win.loadURL(process.env.VITE_DEV_SERVER_URL);
	else win.loadFile(join(app.getAppPath(), "dist", "index.html"));
}
app.whenReady().then(() => {
	createWindow();
	app.on("activate", () => {
		if (BrowserWindow.getAllWindows().length === 0) createWindow();
	});
});
app.on("window-all-closed", () => {
	if (process.platform !== "darwin") app.quit();
});
export {};
