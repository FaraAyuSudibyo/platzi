import { redirect } from "react-router-dom";

export function auth(){
    const access_token = localStorage.getItem("access_token");

    // cek jika di locakstrorage ada access_token makan halamn gaboleh akses
    if (!access_token){
        // perpindahan halamn :
        // 1. navigate : jika func dipanggil lewat event (onchange, dsb)
        // 2. redirect : jika func biasa bukan dari on 
        return redirect("/login");
    }
    // kalau gaada localstorage bole akses 
    return null;
}

export function login(){
    const access_token = localStorage.getItem("access_token")

    if (access_token) {
        return redirect("/");
    }

    return null;
}