'use client';

import { useState } from 'react';

function FormPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false
    });

    const [errors, setErrors] = useState({
        password: false,
        passwordMatch: false
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // Clear errors when user starts typing
        if (name === 'password' || name === 'confirmPassword') {
            setErrors(prev => ({ ...prev, passwordMatch: false }));
        }
    };

    const validatePassword = (pwd: string) => {
        return /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/.test(pwd);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newErrors = { password: false, passwordMatch: false };

        if (!validatePassword(formData.password)) {
            newErrors.password = true;
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.passwordMatch = true;
        }

        setErrors(newErrors);

        if (!newErrors.password && !newErrors.passwordMatch && formData.agreeTerms) {
            console.log('Form submitted:', formData);
            alert('ลงทะเบียนสำเร็จ!');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
            <div className="p-5 pt-10">
                <h1 className="text-4xl font-bold text-center text-gray-800">ลงทะเบียนเข้าสู่ระบบ</h1>
                <p className="text-center text-lg text-gray-600 mt-2">กรุณากรอกข้อมูลของคุณเพื่อสร้างบัญชี</p>
            </div>

            <div className="flex justify-center mt-8 pb-10">
                <form className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 space-y-5" onSubmit={handleSubmit}>
                    {/* ชื่อ */}
                    <div>
                        <h2 className="text-sm font-semibold text-gray-700 mb-2">กรุณาระบุ ชื่อ</h2>
                        <label className="input input-bordered flex items-center gap-2">
                            <svg className="h-5 w-5 opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="ชื่อของคุณ"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="grow"
                            />
                        </label>
                    </div>

                    {/* อีเมล */}
                    <div>
                        <h2 className="text-sm font-semibold text-gray-700 mb-2">กรุณาระบุ Email</h2>
                        <label className="input input-bordered flex items-center gap-2">
                            <svg className="h-5 w-5 opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </g>
                            </svg>
                            <input
                                type="email"
                                placeholder="mail@site.com"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="grow"
                            />
                        </label>
                    </div>

                    {/* รหัสผ่าน */}
                    <div>
                        <h2 className="text-sm font-semibold text-gray-700 mb-2">กรุณาระบุ รหัสผ่าน</h2>
                        <label className={`input input-bordered flex items-center gap-2 ${errors.password ? 'input-error' : ''}`}>
                            <svg className="h-5 w-5 opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <path
                                        d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
                                    ></path>
                                    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                                </g>
                            </svg>
                            <input
                                type="password"
                                placeholder="Password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="grow"
                            />
                        </label>
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1 text-xs">
                                ต้องมากกว่า 8 ตัวอักษร รวมถึง:<br />
                                • ตัวเลขอย่างน้อย 1 ตัว<br />
                                • ตัวพิมพ์เล็กอย่างน้อย 1 ตัว<br />
                                • ตัวพิมพ์ใหญ่อย่างน้อย 1 ตัว
                            </p>
                        )}
                    </div>

                    {/* ยืนยันรหัสผ่าน */}
                    <div>
                        <h2 className="text-sm font-semibold text-gray-700 mb-2">ยืนยัน รหัสผ่าน</h2>
                        <label className={`input input-bordered flex items-center gap-2 ${errors.passwordMatch ? 'input-error' : ''}`}>
                            <svg className="h-5 w-5 opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                    strokeWidth="2.5"
                                    fill="none"
                                    stroke="currentColor"
                                >
                                    <path
                                        d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
                                    ></path>
                                    <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
                                </g>
                            </svg>
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="grow"
                            />
                        </label>
                        {errors.passwordMatch && (
                            <p className="text-red-500 text-sm mt-1">รหัสผ่านไม่ตรงกัน</p>
                        )}
                    </div>

                    {/* เงื่อนไขและข้อตกลง */}
                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            name="agreeTerms"
                            checked={formData.agreeTerms}
                            onChange={handleChange}
                            className="checkbox checkbox-sm"
                        />
                        <label className="text-sm text-gray-600">
                            ฉันยอมรับ <a href="#" className="text-blue-500 hover:underline">เงื่อนไขและข้อตกลง</a>
                        </label>
                    </div>

                    {/* ปุ่มส่ง */}
                    <button
                        type="submit"
                        className="btn btn-primary w-full mt-6"
                    >
                        ลงทะเบียน
                    </button>

                    {/* ลิงก์เข้าสู่ระบบ */}
                    <p className="text-center text-sm text-gray-600">
                        มีบัญชีอยู่แล้ว? <a href="/login" className="text-blue-500 hover:underline font-semibold">เข้าสู่ระบบ</a>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default FormPage
