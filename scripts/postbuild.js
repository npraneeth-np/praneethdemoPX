// GitHub Pages serves 404.html for unknown paths. Copying index.html there
// lets deep links like /accounts/chk-4821 load the SPA and route correctly.
import { copyFileSync } from "node:fs";
copyFileSync("dist/index.html", "dist/404.html");
console.log("Created dist/404.html for SPA deep links");
