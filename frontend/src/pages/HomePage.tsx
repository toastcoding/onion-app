import React from 'react';
import CheckList from "../../../frontend-ts/src/components/CheckList";
import DiaryApp from "../../../frontend-ts/src/components/DiaryApp";

import { Link } from 'react-router-dom';

function HomePage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-[#F9F5F1]">
            <div className="w-full max-w-md p-8 text-center bg-white rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-gray-800">🧅겹겹일지🧅</h1>
                <h2>-쌓아가는 나의 기록-</h2>
                <p className="mt-4 text-gray-600">
                    아래 버튼을 눌러 로그인 또는 회원가입을 진행해주세요.
                </p>
                <div className="mt-8 space-y-4">
                    <Link to="/login">
                        <button
                            className="w-full px-4 py-3 font-medium text-white bg-[#AA5796] rounded-md hover:bg-[#994d86] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#AA5796]"
                        >
                            로그인 페이지로 이동
                        </button>
                    </Link>
                    <Link to="/register">
                        <button
                            className="w-full px-4 py-3 font-medium text-white bg-[#92D050] rounded-md hover:bg-[#82b946] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#92D050]"
                        >
                            회원가입 페이지로 이동
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default HomePage;