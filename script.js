document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('surveyForm');
    const phoneInput = document.getElementById('phone');
    
    // Форматирование номера телефона
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.startsWith('380')) {
            value = '+' + value;
        } else if (value.startsWith('0')) {
            value = '+38' + value;
        } else if (value.length > 0 && !value.startsWith('+')) {
            value = '+380' + value;
        }
        
        // Форматирование: +380 XX XXX XX XX
        if (value.length > 3) {
            value = value.substring(0, 4) + ' ' + value.substring(4);
        }
        if (value.length > 7) {
            value = value.substring(0, 7) + ' ' + value.substring(7);
        }
        if (value.length > 11) {
            value = value.substring(0, 11) + ' ' + value.substring(11);
        }
        if (value.length > 14) {
            value = value.substring(0, 14) + ' ' + value.substring(14);
        }
        if (value.length > 17) {
            value = value.substring(0, 17);
        }
        
        e.target.value = value;
    });
    
    // Обработка отправки формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Валидация
        const birthdate = document.getElementById('birthdate').value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const city = document.getElementById('city').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        
        // Проверка возраста (должен быть совершеннолетним)
        if (birthdate) {
            const birthDate = new Date(birthdate);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();
            
            if (age < 18 || (age === 18 && monthDiff < 0) || (age === 18 && monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                alert('Вибачте, бонусна карта доступна тільки для осіб старше 18 років.');
                return;
            }
        }
        
        // Проверка телефона
        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length !== 12 || !phoneDigits.startsWith('380')) {
            alert('Будь ласка, введіть коректний номер телефону у форматі +380 XX XXX XX XX');
            return;
        }
        
        // Сбор данных формы
        const formData = {
            birthdate: birthdate,
            gender: gender ? gender.value : '',
            city: city,
            phone: phone,
            address: address
        };
        
        // Здесь можно отправить данные на сервер
        console.log('Данные формы:', formData);
        
        // Показываем сообщение об успехе
        alert('Дякуємо! Ваша заявка прийнята. Бонусна карта буде надіслана на вказану адресу протягом 5-7 робочих днів.');
        
        // Очистка формы (опционально)
        // form.reset();
    });
    
    // Валидация даты (нельзя выбрать будущую дату)
    const birthdateInput = document.getElementById('birthdate');
    const today = new Date().toISOString().split('T')[0];
    birthdateInput.setAttribute('max', today);
    
    // Проверка и отображение изображений при их загрузке
    function checkImage(img, placeholder) {
        if (img.src && img.src !== window.location.href) {
            img.onload = function() {
                img.style.display = 'block';
                if (placeholder) {
                    placeholder.querySelector('.placeholder-text').style.display = 'none';
                }
            };
            img.onerror = function() {
                img.style.display = 'none';
                if (placeholder) {
                    placeholder.querySelector('.placeholder-text').style.display = 'block';
                }
            };
            // Попытка загрузить изображение, если src уже установлен
            if (img.src) {
                const tempImg = new Image();
                tempImg.src = img.src;
            }
        }
    }
    
    // Проверяем изображения при загрузке страницы
    const cardImage = document.getElementById('cardImage');
    const cardPlaceholder = cardImage ? cardImage.closest('.image-placeholder') : null;
    if (cardImage && cardImage.src && cardImage.src !== window.location.href) {
        // Если изображение уже загружено, скрываем placeholder-текст
        if (cardImage.complete && cardImage.naturalHeight !== 0) {
            const placeholderText = cardPlaceholder ? cardPlaceholder.querySelector('.placeholder-text') : null;
            if (placeholderText) {
                placeholderText.style.display = 'none';
            }
        } else {
            checkImage(cardImage, cardPlaceholder);
        }
    }
    
    const creativeImages = ['creative1', 'creative2', 'creative3'];
    creativeImages.forEach(function(id) {
        const img = document.getElementById(id);
        if (img) {
            const placeholder = img.closest('.creative-placeholder');
            if (img.src && img.src !== window.location.href) {
                // Если изображение уже загружено, скрываем placeholder-текст
                if (img.complete && img.naturalHeight !== 0) {
                    const placeholderText = placeholder ? placeholder.querySelector('.placeholder-text') : null;
                    if (placeholderText) {
                        placeholderText.style.display = 'none';
                    }
                } else {
                    checkImage(img, placeholder);
                }
            }
        }
    });
});
