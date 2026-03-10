// Подключение функционала "Чертогов Фрилансера"
import { isMobile, menuClose } from "./functions.js";
// Подключение списка активных модулей
import { flsModules } from "./modules.js";

window.onload = function () {
    if (document.body.classList.contains("transition_disabled")) {
        document.body.classList.remove("transition_disabled");
    }
};

document.addEventListener("click", documentActionsClick);

function documentActionsClick(e) {
    const el = e.target;

    if (!el.closest(".header")) {
        if (document.documentElement.classList.contains("menu-open")) {
            menuClose();
        }
    }
}
