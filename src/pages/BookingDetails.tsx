import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BookingDetailsPage() {
    const [bookings, setBookings] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        setBookings(storedBookings);
    }, []);

    if (bookings.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center text-center p-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">No Bookings Found</h1>
                <p className="text-gray-700 dark:text-gray-300 mb-6">You haven’t booked any vehicles yet.</p>
                <button
                    onClick={() => navigate('/vehicles')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    Book a Vehicle
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
            <button
                onClick={() => navigate('/vehicles')}
                className="text-blue-600 mb-6 flex items-center"
            >
                <ArrowLeft className="mr-2" /> Back to Vehicles
            </button>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">My Bookings</h1>

            <div className="grid md:grid-cols-2 gap-6">
                {bookings.map((booking, index) => (
                    <div
                        key={index}
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition transform hover:scale-105"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{booking.vehicle}</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Days:</strong> {booking.days}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Total:</strong> ₹{booking.total.toLocaleString('en-IN')}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Final Price:</strong> ₹{booking.finalTotal}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Name:</strong> {booking.name}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Address:</strong> {booking.address}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>Aadhaar:</strong> {booking.aadhaar}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>License:</strong> {booking.license}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>startDate:</strong> {booking.fromDate}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>EndDate:</strong> {booking.toDate}</p>
                        <p className="text-gray-700 dark:text-gray-300 mb-2"><strong>EndDate:</strong> {booking.imageUrl}</p>


                    </div>
                ))}
            </div>
        </div>
    );
}
