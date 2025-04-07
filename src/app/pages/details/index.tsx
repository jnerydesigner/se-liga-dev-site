export default function PostDetail() {
  return (
    <div className="max-w-3xl mx-auto p-6 text-gray-900">
      {/* Imagem de destaque */}
      <img
        src="/tec2.jpg"
        alt="AI Technology"
        className="w-full h-64 object-cover rounded-lg"
      />

      {/* Informações do Autor */}
      <div className="flex items-center mt-4">
        <img
          src="https://github.com/jnerydesigner.png"
          alt="Jander Nery"
          className="w-12 h-12 rounded-full mr-4"
        />
        <div>
          <p className="font-semibold">Jander Nery</p>
          <p className="text-sm text-gray-500">March 15, 2025 • 8 min read</p>
        </div>
      </div>

      {/* Título */}
      <h1 className="mt-4 text-3xl font-bold">
        The Future of Artificial Intelligence: Transforming Technology Landscape
      </h1>

      {/* Tags */}
      <div className="mt-2 flex gap-2">
        {["Technology", "AI", "Future"].map((tag) => (
          <span
            key={tag}
            className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Conteúdo */}
      <p className="mt-4 text-gray-700">
        Artificial Intelligence has become an integral part of our daily lives,
        revolutionizing how we work, communicate, and solve problems. As we move
        forward into 2025, the possibilities seem endless.
      </p>

      <h2 className="mt-6 text-2xl font-semibold">
        The Evolution of AI Technologies
      </h2>
      <p className="mt-2 text-gray-700">
        The rapid advancement of AI technologies has transformed various
        industries, from healthcare to finance. Machine learning algorithms are
        becoming more sophisticated, enabling systems to learn and adapt with
        minimal human intervention.
      </p>

      {/* Citação */}
      <blockquote className="mt-4 border-l-4 border-blue-500 pl-4 italic text-gray-600">
        “AI is not just about automation; it’s about augmenting human
        capabilities and creating new possibilities for innovation.”
      </blockquote>

      <h2 className="mt-6 text-2xl font-semibold">
        Impact on Business and Society
      </h2>
      <p className="mt-2 text-gray-700">
        Organizations are increasingly adopting AI-driven solutions to
        streamline operations, enhance customer experiences, and gain
        competitive advantages. The societal implications of this technological
        revolution are profound and far-reaching.
      </p>

      {/* Autor */}
      <div className="mt-8 p-4 bg-gray-100 rounded-lg flex items-center">
        <img
          src="https://github.com/jnerydesigner.png"
          alt="Jander Nery"
          className="w-12 h-12 rounded-full mr-4"
        />
        <div>
          <p className="font-semibold">Jander Nery</p>
          <p className="text-gray-600 text-sm">
            Tech Journalist & AI Researcher
          </p>
        </div>
      </div>

      {/* Ícones Sociais */}
      <div className="fixed right-6 top-1/3 flex flex-col gap-3">
        {["twitter", "facebook", "whatsapp", "linkedin"].map((platform) => (
          <a
            key={platform}
            href="#"
            className="text-blue-500 hover:text-blue-700 text-xl"
          >
            <i className={`fab fa-${platform}`}></i>
          </a>
        ))}
      </div>
    </div>
  );
}
