// Очікуємо, поки весь HTML-вміст завантажиться
document.addEventListener("DOMContentLoaded", () => {

    // Отримуємо посилання на всі необхідні елементи
    const form = document.getElementById("subscription-form");
    const emailInput = document.getElementById("email-input");
    const errorMessage = document.getElementById("error-message");
    
    const successDialog = document.getElementById("success-dialog");
    const userEmailSpan = document.getElementById("user-email");
    const closeDialogBtn = document.getElementById("close-dialog-btn");

    // Регулярний вираз для валідації email з завдання 
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

    // Додаємо слухача події "submit" до нашої форми
    form.addEventListener("submit", (event) => {
        // Запобігаємо стандартній поведінці форми (перезавантаженню сторінки)
        event.preventDefault();

        // Отримуємо значення з поля вводу, видаляємо зайві пробіли
        const email = emailInput.value.trim();

        // Перевіряємо email за допомогою регулярного виразу [cite: 6, 7]
        if (emailRegex.test(email)) {
            // УСПІШНА ВАЛІДАЦІЯ
            
            // 1. Приховуємо форму 
            form.style.display = "none";
            
            // 2. Встановлюємо email користувача в діалогове вікно 
            userEmailSpan.textContent = email;

            // 3. Показуємо модальне вікно успіху 
            successDialog.showModal();

            // Скидаємо помилку, якщо вона була
            errorMessage.classList.remove("visible");
            errorMessage.textContent = "";

        } else {
            // НЕУСПІШНА ВАЛІДАЦІЯ
            // Показуємо повідомлення про помилку
            errorMessage.textContent = "Будь ласка, введіть дійсну email адресу.";
            errorMessage.classList.add("visible");
        }
    });

    // Додаємо слухача для кнопки закриття діалогового вікна
    closeDialogBtn.addEventListener("click", () => {
        successDialog.close();
        
        // Опціонально: можна показати форму знову або перезавантажити сторінку
        // Щоб показати форму знову:
        // form.style.display = "flex";
        // emailInput.value = ""; // Очистити поле
        
        // Або просто перезавантажити для скидання стану
        location.reload(); 
    });
});