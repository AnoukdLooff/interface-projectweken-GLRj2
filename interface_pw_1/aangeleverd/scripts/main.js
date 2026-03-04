import dataService from "./dataService.js";
import uiRenderer from "./uiRenderer.js";
import filter from "./filter.js";

filter();
let memes = dataService();
console.log(memes);
uiRenderer(memes);
