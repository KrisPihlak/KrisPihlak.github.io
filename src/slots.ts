import { createApp, createSSRApp } from "vue";
import "./style.css";
import "./slot-projects.css";
import SlotGames from "./components/SlotGames.vue";

const mount = document.querySelector("#app")!;
const app = mount.hasChildNodes()
  ? createSSRApp(SlotGames)
  : createApp(SlotGames);
app.mount(mount);
