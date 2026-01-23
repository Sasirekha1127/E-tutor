import React from 'react';
import netflixLogo from '../assets/trustedcompanines/netflix.png';
import youtubeLogo from '../assets/trustedcompanines/youtube.png';
import googleLogo from '../assets/trustedcompanines/google.png';
import lenovoLogo from '../assets/trustedcompanines/lenovo.png';
import slackLogo from '../assets/trustedcompanines/slack.png';
import microsoftLogo from '../assets/trustedcompanines/microsoft.png';
import lexmark from '../assets/trustedcompanines/lexmark.png';
import microsoft from '../assets/trustedcompanines/microsoft.png';




export default function TrustedCompanies() {
    return (
        <section className="py-20">
            <div className="max-w-[1070px] mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* LEFT CONTENT */}
                    <div className='mt-6'>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                            6.3k trusted companies
                        </h2>
                        <p className="text-gray-500 max-w-md line-clamp-3 ">  
                            Nullam egestas tellus at enim ornare tristique.
                            Class aptent taciti sociosqu ad litora torquent.
                        </p>

                    </div>
                    {/* RIGHT LOGOS CARD */}
                    <div className="bg-white  rounded-xl">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4  ">
                            {[
                                netflixLogo,
                                youtubeLogo,
                                googleLogo,
                                lenovoLogo,
                                slackLogo,
                                microsoftLogo,
                                lexmark,
                                microsoft,
                            ].map((logo, index) => (
                                <div
                                    key={index}
                                    className="bg-white h-[50px] w-full flex items-center justify-center p-8 rounded-md shadow-sm transition-shadow duration-300 hover:shadow-lg"
                                >
                                    <img
                                        src={logo}
                                        alt="company logo"
                                        className="max-h-[20px] max-w-[90px] object-contain"
                                    />
                                </div>
                            ))}

                        </div>
                    </div>


                </div>


            </div>

            {/* </div> */}

            {/* </div> */}
        </section >
    );
}
