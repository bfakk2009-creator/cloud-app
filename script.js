const rules = [
    {
        test: p => p.length >= 12,
        tip: "Сделайте не менее 12 символов"
    },
    {
        test: p => /[a-zа-яё]/.test(p),
        tip: "Добавьте строчные буквы"
    },
    {
        test: p => /[A-ZА-ЯЁ]/.test(p),
        tip: "Добавьте заглавные буквы"
    },
    {
        test: p => /[0-9]/.test(p),
        tip: "Добавьте цифры"
    },
    {
        test: p => /[^A-Za-zА-Яа-яЁё0-9]/.test(p),
        tip: "Добавьте спецсимволы"
    }
];

const passwordInput = document.getElementById("password");

document.getElementById("showPassword")
.addEventListener("change", () => {
    passwordInput.type =
        document.getElementById("showPassword").checked
        ? "text"
        : "password";
});

document.getElementById("check")
.addEventListener("click", () => {

    const password = passwordInput.value;

    const failed = rules.filter(
        rule => !rule.test(password)
    );

    const score = rules.length - failed.length;

    const result = document.getElementById("result");

    document.getElementById("length").textContent =
        "Длина пароля: " + password.length + " символов";

    if (password === "") {
        result.textContent = "Введите тестовый пароль";
        result.style.color = "red";
    } else if (
        ["123456", "qwerty", "password"].includes(
            password.toLowerCase()
        )
    ) {
        result.textContent = "Очень популярный пароль";
        result.style.color = "red";
    } else if (score <= 2) {
        result.textContent = "Слабый пароль";
        result.style.color = "red";
    } else if (score <= 4) {
        result.textContent = "Средний пароль";
        result.style.color = "orange";
    } else {
        result.textContent = "Надёжный пароль";
        result.style.color = "green";
    }

    document.getElementById("tips").innerHTML =
        failed.map(rule => "<li>" + rule.tip + "</li>").join("");
});
