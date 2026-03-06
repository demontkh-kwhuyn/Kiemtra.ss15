
        const authForm = document.getElementById('auth-form');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const rePasswordInput = document.getElementById('re-password');

       
        authForm.addEventListener('submit', function(event) {  
            event.preventDefault();

            const emailValue = emailInput.value;
            const passwordValue = passwordInput.value;
            const rePasswordValue = rePasswordInput.value;

    
            const user = {
                email: emailValue,
                password: passwordValue,
                rePassword: rePasswordValue
            };

            console.log("Đăng kí thành công!");
            console.log(user);

           alert("Đăng ký thành công");
        });