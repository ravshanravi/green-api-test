
const response = document.getElementById("response");

// Общая функция для GET-запросов
async function getRequest(method) {

    const idInstance = document.getElementById("idInstance").value.trim();
    const apiToken = document.getElementById("apiTokenInstance").value.trim();

    if (!idInstance || !apiToken) {
        response.value = "Заполните поля подключения!";
        return;
    }

    const url = `https://api.greenapi.com/waInstance${idInstance}/${method}/${apiToken}`;

    try {
        response.value = "Загрузка...";

        const result = await fetch(url, {
            method: "GET"
        });

        if (!result.ok) {
            const errorData = await result.text();

            response.value = `Ошибка HTTP: ${result.status}\n\n${errorData.replaceAll(apiToken, "[HIDDEN]")}`;

            return;
        }

        const data = await result.json();

        response.value = JSON.stringify(data, null, 4);

    } catch (error) {
        response.value = "Ошибка подключения к API";
    }
}


// Общая функция для POST-запросов
async function postRequest(method, body) {

    const idInstance = document.getElementById("idInstance").value.trim();
    const apiToken = document.getElementById("apiTokenInstance").value.trim();

    if (!idInstance || !apiToken) {
        response.value = "Заполните поля подключения!";
        return;
    }

    const url = `https://api.greenapi.com/waInstance${idInstance}/${method}/${apiToken}`;

    try {
        response.value = "Загрузка...";

        const result = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        if (!result.ok) {
            const errorData = await result.text();

            response.value = `Ошибка HTTP: ${result.status}\n\n${errorData.replaceAll(apiToken, "[HIDDEN]")}`;

            return;
        }

        const data = await result.json();

        response.value = JSON.stringify(data, null, 4);

    } catch (error) {
        response.value = "Ошибка подключения к API";
    }
}


// Метод getStateInstance
document.getElementById("getStateInstance").addEventListener("click", function () {

    getRequest("getStateInstance");

});


// Метод getSettings
document.getElementById("getSettings").addEventListener("click", function () {

    getRequest("getSettings");

});


// Метод sendMessage
document.getElementById("sendMessage").addEventListener("click", function () {

    const phone = document.getElementById("messagePhone").value.trim();
    const message = document.getElementById("messageText").value.trim();

    if (!phone || !message) {
        response.value = "Введите номер телефона и сообщение!";
        return;
    }

    if (!/^\d{7,15}$/.test(phone)) {
        response.value = "Некорректный номер телефона!";
        return;
    }

    const body = {
        chatId: phone + "@c.us",
        message: message
    };

    postRequest("sendMessage", body);

});


// Метод sendFileByUrl
document.getElementById("sendFileByUrl").addEventListener("click", function () {

    const phone = document.getElementById("filePhone").value.trim();
    const fileUrl = document.getElementById("fileUrl").value.trim();

    if (!phone || !fileUrl) {
        response.value = "Введите номер телефона и ссылку на файл!";
        return;
    }

    if (!/^\d{7,15}$/.test(phone)) {
        response.value = "Некорректный номер телефона!";
        return;
    }

    let fileName;

    try {
        const url = new URL(fileUrl);

        if (url.protocol !== "https:" && url.protocol !== "http:") {
            throw new Error("Invalid protocol");
        }

        fileName = decodeURIComponent(url.pathname.split("/").pop());

        if (!fileName) {
            response.value = "Ссылка должна содержать название файла!";
            return;
        }

    } catch (error) {
        response.value = "Некорректная ссылка на файл!";
        return;
    }

    const body = {
        chatId: phone + "@c.us",
        urlFile: fileUrl,
        fileName: fileName
    };

    postRequest("sendFileByUrl", body);

});
