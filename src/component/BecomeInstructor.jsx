import React from 'react';
import instructorImage from '../assets/homepage/instructor.png';

export default function BecomeInstructor() {
    return (
        <div className="relative">

            <section
                className="bg-[#F5F7FA] mx-auto px-6 sm:px-12 lg:px-32 pt-12 pb-32 flex flex-col lg:flex-row items-center gap-6 -mt-16 /* mobilesm:-mt-24 /* tablet */ lg:-mt-28 /* desktop (original) */ z-10 relative"
            >

                {/* Left: Image */}
                <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-start">
                    <img
                        src={instructorImage}
                        alt="Instructor"
                        className="w-full md:w-full lg:w-full shadow-lg"
                    />
                </div>

                {/* Right: Steps */}
                <div className="w-full lg:w-1/2 bg-white p-8 py-10 ">
                    <h3 className="text-2xl font-semibold mb-6">Your teaching & earning steps</h3>

                    {/* Grid: 2 columns, items on a single line */}
                    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <li className="flex items-center text-sm gap-4 whitespace-nowrap">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">1</span>
                            <span>Apply to become instructor</span>
                        </li>
                        <li className="flex items-center text-sm gap-4 whitespace-nowrap">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 text-red-700 font-bold">2</span>
                            <span>Build & edit your profile</span>
                        </li>
                        <li className="flex items-center text-sm gap-4 whitespace-nowrap">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-pink-100 text-pink-700 font-bold">3</span>
                            <span>Create your new course</span>
                        </li>
                        <li className="flex items-center text-sm gap-4 whitespace-nowrap">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-green-100 text-green-700 font-bold">4</span>
                            <span>Start teaching & earning</span>
                        </li>
                    </ol>
                </div>

            </section>
        </div>
    );
}
