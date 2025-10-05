import React, { useState, useEffect } from 'react';

export const App: React.FC = () => {
    const [page, setPage] = useState<'login' | 'verify'>('login');
    const [phone, setPhone] = useState('');
    const [code, setCode] = useState<string[]>(['', '', '', '']);

    useEffect(() => {
        document.title = 'CS360 Assignment 4';
    }, []);

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length <= 9) {
            setPhone(value);
        }
    };

    const handleLogin = () => {
        if (phone.length === 9) {
            setPage('verify');
        }
    };

    const handleCodeChange = (index: number, value: string) => {
        if (value.length <= 1 && /^\d*$/.test(value)) {
            const newCode = [...code];
            newCode[index] = value;
            setCode(newCode);

            if (value && index < 3) {
                const nextInput = document.getElementById(`code-${index + 1}`) as HTMLInputElement | null;
                if (nextInput) nextInput.focus();
            }
        }
    };

    const handleVerify = () => {
        alert('Verification successful!');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
            {page === 'login' ? (
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
                    <div className="text-center mb-8">
                        <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-3xl">

                        </div>
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">Login</h1>
                        <p className="text-gray-500">Enter your phone number</p>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phone Number
                            </label>
                            <div className="flex gap-2">
                                <div className="bg-gray-100 px-4 py-3 rounded-lg border border-gray-300 flex items-center">
                                    <span className="text-gray-700 font-medium">+998</span>
                                </div>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={handlePhoneChange}
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                    placeholder="90 123 45 67"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleLogin}
                            disabled={phone.length !== 9}
                            className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                                Enter 4-digit code
                            </label>
                            <div className="flex gap-3 justify-center">
                                {code.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`code-${index}`}
                                        type="text"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleCodeChange(index, e.target.value)}
                                        className="w-14 h-16 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                                    />
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleVerify}
                            className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-all"
                        >
                            Verify
                        </button>
                    </div>

                    <div className="text-center mt-6 space-y-3">
                        <p className="text-gray-600 text-sm">
                            Didn't receive code?{' '}
                            <button className="text-green-600 hover:text-green-700 font-medium">
                                Resend
                            </button>
                        </p>
                        <button
                            onClick={() => setPage('login')}
                            className="text-gray-600 hover:text-gray-700 text-sm font-medium"
                        >
                            ← Back to login
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default App;
