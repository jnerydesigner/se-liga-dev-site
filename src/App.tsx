function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center text-center p-6">
      <h1 className="text-5xl font-bold text-blue-600 mb-4">Se Liga Dev</h1>

      <p className="text-xl text-gray-700 mb-6">
        Estamos trabalhando duro para trazer o melhor conteúdo para você! E
        Agora com automação do Jenkins
      </p>
      <p className="text-lg text-gray-500">
        Nosso site está em construção. Volte em breve!
      </p>

      <div className="mt-8">
        <span className="text-6xl">🚧</span>
      </div>

      <footer className="mt-12 text-gray-400 text-sm">
        © {new Date().getFullYear()} Se Liga Dev. Todos os direitos reservados.
      </footer>
    </div>
  );
}

export default App;
