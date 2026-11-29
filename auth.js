function updateAuthNav() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const authNav = document.getElementById('authNav');
    if (!authNav) return;

    if (user && user.name) {
        authNav.innerHTML = `<a href="javascript:void(0)" onclick="userLogout()" class="btn-nav-logout">Logout (${user.name.split(' ')[0]})</a>`;
    } else {
        authNav.innerHTML = `<a href="user-login.html" class="btn-nav-login">Login</a>`;
    }
}

function userLogout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('customerPhone');
    window.location.reload();
}

document.addEventListener('DOMContentLoaded', updateAuthNav);
