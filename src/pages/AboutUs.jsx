import Title from "../../components/Title";
import { AiOutlineAim } from "react-icons/ai";
import { IoIosJet } from "react-icons/io";

const AboutUs = () => {
  const coffeeSteps = [
    {
      step: "1",
      title: "Seçim",
      desc: "En kaliteli çekirdekleri özenle seçiyoruz",
      icon: "🌱",
    },
    {
      step: "2",
      title: "Kavurma",
      desc: "Ustalıkla kavurup aromasını çıkarıyoruz",
      icon: "🔥",
    },
    {
      step: "3",
      title: "Öğütme",
      desc: "Taze öğütüm için özenle hazırlıyoruz",
      icon: "⚙️",
    },
    {
      step: "4",
      title: "Demleme",
      desc: "Mükemmel fincanınızı hazırlıyoruz",
      icon: "☕",
    },
  ];

  return (
    <div className="w-full bg-gradient-to-r from-white to-green-50">
        <Title  title="Hakkımızda" />
        <div className="max-w-screen px-32 py-20 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-xl shadow-xl p-10 flex flex-col items-center text-center hover:scale-105 transition">
              <AiOutlineAim className="text-6xl text-orange-500" />
              <h3 className="text-2xl font-bold text-gray-800 mt-6">
                Misyonumuz
              </h3>
              <p className="text-gray-600 mt-4">
                Müşterilerimize en kaliteli kahve çekirdeklerini, taze kavrulmuş
                ve özenle hazırlanmış şekilde sunarak kahve deneyimini bir keyfe
                dönüştürmek. Yerel üreticileri destekleyerek sürdürülebilir
                tarımı teşvik etmek ve her fincanda doğallığı, lezzeti ve
                samimiyeti buluşturmak.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-xl p-10 flex flex-col items-center text-center hover:scale-105 transition">
              <IoIosJet className="text-6xl text-orange-500" />
              <h3 className="text-2xl font-bold text-gray-800 mt-6">
                Vizyonumuz
              </h3>
              <p className="text-gray-600 mt-4">
                Dünyada kahve kültürünün gelişmesine katkıda bulunan, yenilikçi
                ve çevre dostu uygulamalarıyla tanınan öncü bir marka olmak.
                Sadece kahve değil, aynı zamanda paylaşım, dostluk ve ilham dolu
                anlar yaratarak müşterilerimizin hayatına dokunmak.
              </p>
            </div>
          </div>
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              ☕ Kahve Sürecimiz
            </h3>
            <p className="text-gray-600 text-lg">
              Çekirdekten fincana mükemmellik yolculuğu
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {coffeeSteps.map((process, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl hover:scale-105 transition"
              >
                <div className="bg-gradient-to-r from-green-600 to-amber-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <div className="text-4xl mb-4">{process.icon}</div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  {process.title}
                </h4>
                <p className="text-gray-600 text-sm">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
    </div>
  );
};

export default AboutUs;
