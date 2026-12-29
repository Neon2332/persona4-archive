document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#registration");
    const successScreen = document.querySelector("#success-screen");
    const resName = document.querySelector("#res-name");
    const resEmail = document.querySelector("#res-email");
    const resCategory = document.querySelector("#res-category");

    if (!form) return;

    const showError = (fieldId, message) => {
        const input = document.querySelector(`#${fieldId}`);
        const errorEl = document.querySelector(`#err-${fieldId}`);
        if (errorEl) {
            errorEl.textContent = message;
        }
        if (input) {
            input.classList.add("is-invalid");
            input.setAttribute("aria-invalid", "true");
        }
    };

    const clearError = (fieldId) => {
        const input = document.querySelector(`#${fieldId}`);
        const errorEl = document.querySelector(`#err-${fieldId}`);
        if (errorEl) {
            errorEl.textContent = "";
        }
        if (input) {
            input.classList.remove("is-invalid");
            input.removeAttribute("aria-invalid");
        }
    };

    const fieldsToClear = [
        "lastName",
        "firstName",
        "birthDate",
        "email",
        "phone",
        "country",
        "city",
        "password",
        "confirmPassword",
        "arcana",
        "favoriteCharacter",
        "rules"
    ];

    fieldsToClear.forEach((id) => {
        const el = document.querySelector(`#${id}`);
        if (!el) return;
        const eventType = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
        el.addEventListener(eventType, () => clearError(id));
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        fieldsToClear.forEach(clearError);

        let isValid = true;

        const lastName = document.querySelector("#lastName").value.trim();
        const firstName = document.querySelector("#firstName").value.trim();
        const birthDate = document.querySelector("#birthDate").value.trim();
        const email = document.querySelector("#email").value.trim();
        const phone = document.querySelector("#phone").value.trim();
        const country = document.querySelector("#country").value;
        const city = document.querySelector("#city").value.trim();
        const password = document.querySelector("#password").value;
        const confirmPassword = document.querySelector("#confirmPassword").value;
        const arcana = document.querySelector("#arcana").value;
        const favoriteCharacter = document.querySelector("#favoriteCharacter").value;
        const rulesAccepted = document.querySelector("#rules").checked;

        if (!lastName) {
            showError("lastName", "Поле обязательно для заполнения");
            isValid = false;
        }

        if (!firstName) {
            showError("firstName", "Поле обязательно для заполнения");
            isValid = false;
        } else if (firstName.length < 2) {
            showError("firstName", "Минимум 2 символа");
            isValid = false;
        }

        if (!birthDate) {
            showError("birthDate", "Поле обязательно для заполнения");
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            showError("email", "Поле обязательно для заполнения");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            showError("email", "Введите корректный email");
            isValid = false;
        }

        if (!phone) {
            showError("phone", "Поле обязательно для заполнения");
            isValid = false;
        }

        if (!country) {
            showError("country", "Выберите страну");
            isValid = false;
        }

        if (!city) {
            showError("city", "Поле обязательно для заполнения");
            isValid = false;
        }

        if (!password) {
            showError("password", "Поле обязательно для заполнения");
            isValid = false;
        } else if (password.length < 8) {
            showError("password", "Минимальная длина – 8 символов");
            isValid = false;
        } else if (!/[A-ZА-Я]/.test(password)) {
            showError("password", "Добавьте хотя бы одну заглавную букву");
            isValid = false;
        } else if (!/\d/.test(password)) {
            showError("password", "Добавьте хотя бы одну цифру");
            isValid = false;
        }

        if (!confirmPassword) {
            showError("confirmPassword", "Поле обязательно для заполнения");
            isValid = false;
        } else if (password !== confirmPassword) {
            showError("confirmPassword", "Пароли не совпадают");
            isValid = false;
        }

        if (!arcana) {
            showError("arcana", "Выберите аркану");
            isValid = false;
        }

        if (!favoriteCharacter) {
            showError("favoriteCharacter", "Выберите персонажа");
            isValid = false;
        }

        if (!rulesAccepted) {
            showError("rules", "Необходимо согласие с правилами сайта");
            isValid = false;
        }

        if (!isValid) return;

        resName.textContent = `${firstName} ${lastName}`;
        resEmail.textContent = email;
        resCategory.textContent = arcana;

        form.hidden = true;
        successScreen.hidden = false;
        successScreen.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const surveyForm = document.querySelector("#survey");
    if (surveyForm) {
        surveyForm.addEventListener("submit", (event) => {
            event.preventDefault();
            alert("Анкета успешно заполнена (демо-режим, данные не отправляются на сервер).");
            surveyForm.reset();
        });
    }
});