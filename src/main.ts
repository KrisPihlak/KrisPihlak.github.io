import { createApp, createSSRApp } from "vue";
import "./style.css";
import App from "./App.vue";

const mount = document.querySelector("#app")!;
const app = mount.hasChildNodes() ? createSSRApp(App) : createApp(App);
app.mount(mount);
