import { useState, useEffect } from "react";
import { Spinner, Card } from "flowbite-react";

export default function Dashboard() {
    const [user, setUser] = useState([]);

    const [loading, setLoading] = useState(true);

    async function getDataUser() {
        const url = "https://api.escuelajs.co/api/v1/users/1";
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();
            setUser(result);
            setLoading(false);8
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        getDataUser();
    }, []);

    if (loading == true) {
        return (
            <div className="block mx-auto mt-70 w-50">
                <Spinner /> Sedang memuat data...
            </div>
        );
    }

    return (
        <Card className="max-w-xl mx-auto p-6 mt-20">
            <h1 className="text-3xl font-bold text-center mb-3">Profile</h1>
            <div className="flex items-center gap-4 pb-4">
                <img
                    src={user.avatar}
                    alt="avatar"
                    className="w-20 h-20 rounded-full shadow"
                />
                <div>
                    <h5 className="text-xl font-semibold">{user.name}</h5>
                    <span
                        className={`inline-block mt-1 px-3 py-1 text-xs rounded-full text-white ${user.role === "admin" ? "bg-purple-600" : "bg-gray-600"
                            }`}
                    >
                        {user.role === "admin" ? "Admin" : "Customer"}
                    </span>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
                <div>
                    <p>Email</p>
                    <p className="font-medium">{user.email}</p>
                </div>
                <div>
                    <p>Password</p>
                    <p className="font-medium">{user.password}</p>
                </div>
            </div>
        </Card>
    );
}