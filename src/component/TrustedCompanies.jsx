import netflixLogo from '../assets/trustedcompanines/netflix.png';
import youtubeLogo from '../assets/trustedcompanines/youtube.png';
import googleLogo from '../assets/trustedcompanines/google.png';
import lenovoLogo from '../assets/trustedcompanines/lenovo.png';
import slackLogo from '../assets/trustedcompanines/slack.png';
import microsoftLogo from '../assets/trustedcompanines/microsoft.png';
import lexmark from '../assets/trustedcompanines/lexmark.png';

export default function TrustedCompanies() {
  const logos = [
    netflixLogo,
    youtubeLogo,
    googleLogo,
    lenovoLogo,
    slackLogo,
    microsoftLogo,
    lexmark,
    microsoftLogo,
  ];

  return (
    <section className="py-20 bg-[#F5F7FA]">
      <div className="max-w-[1100px] mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-14 items-start lg:items-center">

          {/* LEFT */}
          <div className='ml-4'>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6.3k trusted companies
            </h2>
            <p className="text-gray-500 max-w-md line-clamp-3">
              Nullam egestas tellus at enim ornare tristique.
              Class aptent taciti sociosqu ad litora torquent.
            </p>
          </div>

          {/* RIGHT */}
          <div className="p-6 rounded-xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {logos.map((logo, index) => (
                <div
                  key={index}
                  className="
                    bg-white
                    w-full
                    h-20
                    flex items-center justify-center
                    p-4
                    rounded-lg
                    shadow-sm
                    hover:shadow-md
                    transition
                  "
                >
                  <img
                    src={logo}
                    alt="company logo"
                    className="max-h-[28px] max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
