// ======================================
// SMART CAMPUS ANH PREMIUM
// ======================================

// SPLASH SCREEN
window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("splash").style.display = "none";

        const loginStatus =
            localStorage.getItem("anh_login");

        if (loginStatus === "true") {

            document.getElementById("app").style.display = "block";

        } else {

            document.getElementById("login-page").style.display = "flex";

        }

        loadTheme();
        loadProfilePhoto();

    }, 2500);

});

// ======================================
// LOGIN
// ======================================

function login() {

    const npm =
        document.getElementById("npm").value;

    const password =
        document.getElementById("password").value;

    if (
        npm === "242302026" &&
        password === "ayu123"
    ) {

        localStorage.setItem(
            "ayu_login",
            "true"
        );

        document.getElementById(
            "login-page"
        ).style.display = "none";

        document.getElementById(
            "app"
        ).style.display = "block";

        showToast(
            "Login Berhasil 🎉"
        );

    } else {

        showToast(
            "NPM atau Password Salah ❌"
        );

    }

}

// ======================================
// LOGOUT
// ======================================

function logout() {

    const yakin =
        confirm(
            "Yakin ingin logout?"
        );

    if (yakin) {

        localStorage.removeItem(
            "anh_login"
        );

        location.reload();

    }

}

// ======================================
// NAVIGATION
// ======================================

function showPage(pageId, element) {

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove(
                "active"
            );

        });

    document
        .getElementById(pageId)
        .classList.add("active");

    document
        .querySelectorAll(".nav")
        .forEach(nav => {

            nav.classList.remove(
                "active"
            );

        });

    element.classList.add(
        "active"
    );

}

// ======================================
// DARK MODE
// ======================================

function loadTheme() {

    const theme =
        localStorage.getItem(
            "anh_theme"
        );

    if (
        theme === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );

    }

}

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const darkBtn =
            document.getElementById(
                "darkBtn"
            );

        darkBtn?.addEventListener(
            "click",
            () => {

                document.body.classList.toggle(
                    "dark"
                );

                if (
                    document.body.classList.contains(
                        "dark"
                    )
                ) {

                    localStorage.setItem(
                        "anh_theme",
                        "dark"
                    );

                    showToast(
                        "Dark Mode Aktif 🌙"
                    );

                } else {

                    localStorage.setItem(
                        "anh_theme",
                        "light"
                    );

                    showToast(
                        "Light Mode Aktif ☀️"
                    );

                }

            }
        );

    }
);

// ======================================
// FOTO PROFIL
// ======================================

function loadProfilePhoto() {

    const savedPhoto =
        localStorage.getItem(
            "anh_profile"
        );

    if (savedPhoto) {

        const profileImage =
            document.getElementById(
                "profileImage"
            );

        const headerPhoto =
            document.getElementById(
                "headerPhoto"
            );

        if (profileImage)
            profileImage.src =
                savedPhoto;

        if (headerPhoto)
            headerPhoto.src =
                savedPhoto;

    }

}

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const upload =
            document.getElementById(
                "uploadPhoto"
            );

        upload?.addEventListener(
            "change",
            (e) => {

                const file =
                    e.target.files[0];

                if (!file) return;

                const reader =
                    new FileReader();

                reader.onload =
                    function(event) {

                    const image =
                        event.target.result;

                    document.getElementById(
                        "profileImage"
                    ).src = image;

                    document.getElementById(
                        "headerPhoto"
                    ).src = image;

                    localStorage.setItem(
                        "anh_profile",
                        image
                    );

                    showToast(
                        "Foto Profil Diperbarui 📸"
                    );

                };

                reader.readAsDataURL(
                    file
                );

            }
        );

    }
);

// ======================================
// TOAST NOTIFICATION
// ======================================

function showToast(message) {

    const toast =
        document.createElement(
            "div"
        );

    toast.className =
        "toast";

    toast.innerText =
        message;

    document.body.appendChild(
        toast
    );

    setTimeout(() => {

        toast.classList.add(
            "show"
        );

    }, 100);

    setTimeout(() => {

        toast.remove();

    }, 3000);

}

// ======================================
// PWA SERVICE WORKER
// ======================================

if (
    "serviceWorker" in navigator
) {

    window.addEventListener(
        "load",
        () => {

            navigator.serviceWorker
                .register("sw.js")
                .then(() => {

                    console.log(
                        "PWA Aktif 🚀"
                    );

                })
                .catch(err => {

                    console.log(
                        err
                    );

                });

        }
    );

}

// ======================================
// INFO
// ======================================

console.log(
    "🔥 Smart Campus AYU Premium Ready"
);