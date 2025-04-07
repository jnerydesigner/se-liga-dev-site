import { Link } from "react-router";

export const CardSection = () => {
  return (
    <div className="flex justify-center items-center flex-col md:grid md:grid-cols-3 gap-6 md:w-6xl mx-auto p-6">
      {/* Card Principal */}
      <div className="relative col-span-2 row-span-2 h-[400px] rounded-lg overflow-hidden">
        <img src="/tec1.jpeg" alt="AI" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white">
          <span className="text-sm">Technology — 17 Feb, 2024</span>
          <h2 className="text-2xl font-bold">
            How AI is Changing the Way We Work and Live
          </h2>
          <Link to="/post">Leia Mais</Link>
        </div>
      </div>

      {/* Card 2 */}
      <div className="relative h-[190px] rounded-lg overflow-hidden">
        <img
          src="/tec2.jpg"
          alt="Travel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
          <span className="text-sm">Travel — 17 Feb, 2024</span>
          <h2 className="text-lg font-bold">
            How to Travel Like a Local: Insider Tips
          </h2>
          <Link to="/post">Leia Mais</Link>
        </div>
      </div>

      {/* Card 3 */}
      <div className="relative h-[190px] rounded-lg overflow-hidden">
        <img
          src="/tec3.png"
          alt="Lifestyle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
          <span className="text-sm">Lifestyle — 17 Feb, 2024</span>
          <h2 className="text-lg font-bold">
            5 dias de produtividade na sua vida
          </h2>
          <Link to="/post">Leia Mais</Link>
        </div>
      </div>
    </div>
  );
};
