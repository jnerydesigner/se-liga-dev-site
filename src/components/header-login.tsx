import { Link } from "react-router";
import { Button } from "./ui/button";
import { Menu, Search } from "lucide-react";

export const HeaderLogin = () => {
  return (
    <header className="w-full h-[200px] md:w-6xl mx-auto p-6 md:h-[112px] flex items-center justify-between flex-col md:flex-row px-6 bg-white shadow-md">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          className="bg-midnight-blue text-white cursor-pointer hover:bg-wet-asphalt hover:text-white h-[50px] w-[50px]"
        >
          <Menu size={24} />
        </Button>
        <Button
          variant="ghost"
          className="bg-midnight-blue text-white cursor-pointer hover:bg-wet-asphalt hover:text-white h-[50px] w-[50px]"
        >
          <Search size={24} />
        </Button>
      </div>
      <Link to="/">
        <h1 className="text-2xl md:text-3xl font-bold">SELIGADEV</h1>
      </Link>
      <Button
        variant="ghost"
        className="bg-midnight-blue text-white cursor-pointer hover:bg-wet-asphalt hover:text-white h-[50px] w-auto"
      >
        Inscreva-se
      </Button>
    </header>
  );
};
