// Подключение из node_modules
import * as noUiSlider from "nouislider";

// Подключение стилей из scss/base/forms/range.scss
// в файле scss/forms/forms.scss

// Подключение cтилей из node_modules
// import "nouislider/dist/nouislider.css";

export function rangeInit() {
    const slider = document.querySelector("[data-range]");
    if (slider) {
        let valueElement = document.querySelector("[data-range-value]");
        noUiSlider.create(slider, {
            start: [75],
            connect: "lower",
            range: {
                min: [0],
                max: [100],
            },
            step: 1,
        });
        slider.noUiSlider.on("update", function (values, handle) {
            valueElement.innerHTML = Math.round(values[handle]) + "&nbsp;%";
        });
    }
}
rangeInit();
