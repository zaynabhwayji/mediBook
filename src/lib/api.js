const API = process.env.NEXT_PUBLIC_API_URL;

// Register a new user
export async function registerUser(name, email, password) {
    const response = await fetch(`${API}/auth/register`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to register user");
    }

    return data;
}

// Login a user
export async function loginUser(email, password) {
    const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to login user");
    }

    return data;
}

// Get /me endpoint to fetch user data
export async function getMe() {
    const response = await fetch(`${API}/auth/me`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Invalid token or failed to fetch user data");
    }

    return data;
}

// Logout a user
export async function logoutUser() {
    const response = await fetch(`${API}/auth/logout`, {
        method: "POST",
        credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to logout");
    }

    return data;
}


//get doctors with optional search and specialty filters
export async function getDoctors(search = "", specialty = "") {
    const params = new URLSearchParams();

    if (search.trim()) {
        params.append("search", search.trim());
    }

    if (specialty) {
        params.append("specialty", specialty);
    }

    const res = await fetch(
        `${API}/doctors?${params.toString()}`,
        {
            method: "GET",
            credentials: "include"
        }
    );

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch doctors");
    }

    return data;
}

// Get doctor by ID
export async function getDoctorById(id) {
    const res = await fetch(`${API}/doctors/${id}`, {
        method: "GET",
        credentials: "include"
    });
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch doctor details");
    }
    return data;
}


// Get Doctor's available time slots by ID and selected date
export async function getDoctorTimeSlots(doctorId, date) {
    const res = await fetch(
        `${API}/doctors/${doctorId}/slots?date=${encodeURIComponent(date)}`,
        {
            method: "GET",
            credentials: "include"
        }
    );

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to fetch doctor's time slots");
    }

    return data;
}


// Create a new appointment
export async function createAppointment(appointmentData) {
    const response = await fetch(`${API}/appointments`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(appointmentData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to create appointment");
    }
    return data;
}

// Get appointments for the logged-in user
export async function getMyAppointments() {
    const response = await fetch(`${API}/appointments/my`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch appointments");
    }
    return data;
}

// Doctor Update my schedule
export async function getDoctorSchedule(doctorId) {
    const response = await fetch(`${API}/${doctorId}/me/schedule`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch doctor's schedule");
    }
    return data;
}   

// ADMIN CREATE DOCTOR
export async function createDoctor(doctorData) {
    const response = await fetch(`${API}/doctors`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(doctorData),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to create doctor");
    }
    return data;
}

//admin get all doctors and users
export async function getAllUsers() {
    const response = await fetch(`${API}/doctors/users`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch doctors");
    }   
    return data;
}

// DELETE DOCTOR
export async function deleteDoctor(doctorId) {
    const response = await fetch(`${API}/doctors/${doctorId}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to delete doctor");
    }
    return data;
}

// admin get all appointments
export async function getAllAppointments() {
    const response = await fetch(`${API}/appointments`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch appointments");
    }
    return data;
}

// patch status of appointment
export async function updateAppointmentStatus(appointmentId, status) {
    const response = await fetch(`${API}/appointments/${appointmentId}/status`, {
        method: "PATCH",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to update appointment status");
    }
    return data;
}

// doctor add appointment notes
export async function addAppointmentNotes(appointmentId, notes) {
    const response = await fetch(`${API}/appointments/${appointmentId}/notes`, {    
    method: "PATCH",
    credentials: "include",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({ notes }),
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to add appointment notes");
    }
    return data;
}

//Get Admin Stats
export async function getAdminStats() {
    const response = await fetch(`${API}/stats/admin`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch admin stats");
    }
    return data;
}

//Get Doctor Stats
export async function getDoctorStats() {
    const response = await fetch(`${API}/stats/doctor`, {   
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch doctor stats");
    }
    return data;
}

//Get Patient Stats
export async function getPatientStats() {
    const response = await fetch(`${API}/stats/patient`, {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
    });
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch patient stats");
    }   
    return data;
}   

