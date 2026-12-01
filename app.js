function showMessage(message) {
    alert(message);
}

function getUsers() {
    var savedUsers = localStorage.getItem('rideGoUsers');

    if (savedUsers == null) {
        var users = [
            {
                name: 'RideGo Admin',
                phone: 'admin',
                password: 'admin123',
                role: 'admin',
                status: 'active',
                profilePhoto: '',
                documents: []
            }
        ];

        localStorage.setItem('rideGoUsers', JSON.stringify(users));
        return users;
    }

    return JSON.parse(savedUsers);
}

function saveUsers(users) {
    try {
        localStorage.setItem('rideGoUsers', JSON.stringify(users));
        return true;
    } catch (error) {
        if (error.name == 'QuotaExceededError' || error.name == 'NS_ERROR_DOM_QUOTA_REACHED') {
            showMessage('Browser storage is full. Try a smaller profile picture.');
            return false;
        }

        throw error;
    }
}

function getSosAlerts() {
    var savedAlerts = localStorage.getItem('rideGoSos');

    if (savedAlerts == null) {
        return [];
    }

    return JSON.parse(savedAlerts);
}

function saveSosAlerts(alerts) {
    localStorage.setItem('rideGoSos', JSON.stringify(alerts));
}

function sendSosAlert() {
    var currentUser = getCurrentUser();

    if (currentUser == null) {
        showMessage('Please log in before sending an SOS alert.');
        return;
    }

    var shouldSend = window.confirm('Send an SOS alert to the RideGo admin on this browser?');

    if (shouldSend == false) {
        return;
    }

    var alerts = getSosAlerts();
    var newAlert = {
        id: new Date().getTime(),
        name: currentUser.name,
        phone: currentUser.phone,
        role: currentUser.role,
        time: new Date().toLocaleString(),
        status: 'open'
    };

    alerts.push(newAlert);
    saveSosAlerts(alerts);
    showMessage('SOS alert recorded. RideGo admin can review it on this browser.');
}

function getCurrentUser() {
    var currentPhone = localStorage.getItem('rideGoCurrentPhone');
    var users = getUsers();

    for (var i = 0; i < users.length; i++) {
        if (users[i].phone == currentPhone) {
            return users[i];
        }
    }

    return null;
}

function requireRole(role) {
    var currentUser = getCurrentUser();

    if (currentUser == null || currentUser.role != role) {
        showMessage('Please log in with a ' + role + ' account.');
        window.location.href = 'index.html';
        return false;
    }

    updateNavbar();
    return true;
}

function updateNavbar() {
    var navigation = document.getElementById('mainNav');
    var accountInfo = document.getElementById('accountInfo');
    var currentUser = getCurrentUser();

    if (navigation == null) {
        return;
    }

    var links = '<a href="index.html">Home</a>';
    links += '<a href="details.html">Project guide</a>';

    if (currentUser == null) {
        links += '<a href="register.html">Create account</a>';
    } else if (currentUser.role == 'passenger') {
        links += '<a href="passenger.html">Passenger page</a>';
        links += '<a href="#" onclick="logout()">Log out</a>';
    } else if (currentUser.role == 'rider') {
        links += '<a href="rider.html">Rider page</a>';
        links += '<a href="#" onclick="logout()">Log out</a>';
    } else if (currentUser.role == 'admin') {
        links += '<a href="admin.html">Admin page</a>';
        links += '<a href="#" onclick="logout()">Log out</a>';
    }

    navigation.innerHTML = links;

    if (accountInfo != null) {
        if (currentUser == null) {
            accountInfo.innerText = 'Guest';
        } else {
            accountInfo.innerText = 'Signed in: ' + currentUser.name + ' (' + currentUser.role + ')';
        }
    }
}

function logout() {
    localStorage.removeItem('rideGoCurrentPhone');
    window.location.href = 'index.html';
}

function showProfile(user) {
    var picture = document.getElementById('profilePicture');
    var name = document.getElementById('profileName');
    var phone = document.getElementById('profilePhone');

    if (picture != null && user.profilePhoto != '') {
        picture.src = user.profilePhoto;
    }

    if (name != null) {
        name.innerText = user.name;
    }

    if (phone != null) {
        phone.innerText = user.phone;
    }
}

function getDateDaysAgo(daysAgo) {
    var date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() - daysAgo);
    return date;
}

function getSampleRiderTrips() {
    return [
        {
            date: getDateDaysAgo(0),
            type: 'Bike',
            route: 'Home to City Centre',
            amount: 650,
            status: 'Completed',
            rating: 5,
            review: 'Great trip, arrived on time.'
        },
        {
            date: getDateDaysAgo(0),
            type: 'Rickshaw',
            route: 'Main Market to Bus Station',
            amount: 450,
            status: 'Completed',
            rating: 4,
            review: 'Friendly and helpful rider.'
        },
        {
            date: getDateDaysAgo(1),
            type: 'Car',
            route: 'City Centre to Main Market',
            amount: 0,
            status: 'Cancelled',
            rating: 0
        },
        {
            date: getDateDaysAgo(2),
            type: 'Bike',
            route: 'Old Town to City Centre',
            amount: 500,
            status: 'Completed',
            rating: 5,
            review: 'Smooth and comfortable ride.'
        },
        {
            date: getDateDaysAgo(3),
            type: 'Car',
            route: 'Bus Station to Airport',
            amount: 900,
            status: 'Completed',
            rating: 4,
            review: 'Safe and polite service.'
        },
        {
            date: getDateDaysAgo(5),
            type: 'Rickshaw',
            route: 'City Centre to Old Town',
            amount: 350,
            status: 'Completed',
            rating: 5,
            review: 'Quick and easy ride.'
        },
        {
            date: getDateDaysAgo(6),
            type: 'Bike',
            route: 'Main Market to Home',
            amount: 250,
            status: 'Completed',
            rating: 4,
            review: 'Good service, thank you.'
        }
    ];
}
