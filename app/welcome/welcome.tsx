import { useState } from "react";
import {
  Plus,
  Mic,
  Menu,
  ChevronLeft,
  X,
  MessageSquarePlus,
  User,
} from "lucide-react";

export function Welcome() {
  const [inputValue, setInputValue] = useState("");
  const [currentPage, setCurrentPage] = useState<"input" | "result" | "blank">(
    "input"
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (inputValue.trim()) {
      setCurrentPage("result");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full h-screen bg-gray-600 flex flex-col overflow-hidden relative">
        {/* Top bar */}
        <div className="flex justify-between items-center p-4 absolute top-0 left-0 right-0 bg-gray-600/60 backdrop-blur-md">
          <img
            src="app/assets/logo/logo_thinking.png"
            alt="Thinking Logo"
            className="w-10 h-10"
          />
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="cursor-pointer"
          >
            <Menu className="text-white w-6 h-6" />
          </button>
        </div>

        {/* Main content */}
        {currentPage === "input" ? (
          <div className="flex-1 flex items-center justify-center p-4">
            <div className="w-full max-w-md px-4">
              <h1 className="text-center mb-20 text-white text-xl font-light">
                Olá, Celso Otomano
              </h1>
              <h2 className="text-center mb-8 text-white text-[32px] font-bold">
                O que quer decidir?
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="relative">
                  <Plus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="O que comer hoje?"
                    className="w-full pl-11 pr-11 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors text-white placeholder-gray-300"
                  />
                  <Mic className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                </div>
                <button
                  type="submit"
                  className="w-full mt-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  Gerar opções
                </button>
              </form>
            </div>
          </div>
        ) : currentPage === "result" ? (
          <div className="flex-1 flex flex-col justify-between px-2 pt-24 pb-36 overflow-y-auto custom-scrollbar">
            <div className="w-full max-w-md px-4 mx-auto">
              <button
                onClick={() => {
                  setCurrentPage("input");
                  setInputValue("");
                }}
                className="text-white hover:text-gray-300 transition-colors mb-6 flex items-center"
              >
                <ChevronLeft className="w-5 h-5 mr-1" />
                Voltar
              </button>

              <div className="text-white space-y-4 mb-6">
                <p>
                  Depende do momento e do objetivo 😊 Aqui vão opções rápidas, e
                  se quiser eu personalizo:
                </p>

                <div>
                  <p className="mb-2">🍳 Café da manhã</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>Ovos mexidos + fruta</li>
                    <li>Iogurte natural com frutas e granola</li>
                    <li>Pão integral com queijo ou pasta de amendoim</li>
                  </ul>
                </div>

                <div>
                  <p className="mb-2">🍽️ Almoço</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>Arroz, feijão, frango grelhado e salada</li>
                    <li>Carne ou peixe + legumes + batata ou arroz</li>
                    <li>Massa simples com molho de tomate e proteína</li>
                  </ul>
                </div>

                <div>
                  <p className="mb-2">🌮 Jantar (mais leve)</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>Omelete com legumes</li>
                    <li>Sopa de legumes com frango</li>
                    <li>Salada completa com proteína</li>
                  </ul>
                </div>

                <div>
                  <p className="mb-2">🍎 Lanche</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>Fruta + castanhas</li>
                    <li>Iogurte</li>
                    <li>Sanduíche natural</li>
                  </ul>
                </div>

                <div>
                  <p className="mb-2">Se quiser, me diga:</p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>É agora (almoço/jantar/lanche)?</li>
                    <li>
                      Quer algo saudável, rápido ou mais gostoso/conforto?
                    </li>
                    <li>Tem alguma restrição alimentar?</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="w-full max-w-md px-4 mx-auto fixed bottom-0 left-0 right-0 bg-gray-600 backdrop-blur-md pb-8">
              <form onSubmit={handleSubmit}>
                <div className="relative mb-4">
                  <Plus className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="O que comer hoje?"
                    className="w-full pl-11 pr-11 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors text-white placeholder-gray-300"
                  />
                  <Mic className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                >
                  Gerar opções
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1">{/* Blank page with same header */}</div>
        )}

        {/* Overlay */}
        {isSidebarOpen && (
          <div
            className="absolute inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`absolute top-0 right-0 h-full w-64 bg-gray-700 z-50 transform transition-transform duration-300 ${
            isSidebarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex justify-between items-center p-4 border-b border-gray-600">
              <span className="text-white">Menu</span>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex-1 p-4">
              <button
                onClick={() => {
                  setCurrentPage("input");
                  setInputValue("");
                  setIsSidebarOpen(false);
                }}
                className="w-full text-left text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-2"
              >
                <MessageSquarePlus className="w-5 h-5" />
                Novo chat
              </button>
              <button
                onClick={() => {
                  setIsSidebarOpen(false);
                }}
                className="w-full text-left text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-2"
              >
                <User className="w-5 h-5" />
                Meu perfil
              </button>

              <div className="mt-6">
                <h3 className="text-white text-sm mb-3 px-4 opacity-80">
                  Suas dúvidas mais frequentes
                </h3>
                <button
                  onClick={() => {
                    setInputValue("O que comer?");
                    setIsSidebarOpen(false);
                    setCurrentPage("input");
                  }}
                  className="w-full text-left text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  O que comer?
                </button>
                <button
                  onClick={() => {
                    setInputValue("O que assistir?");
                    setIsSidebarOpen(false);
                    setCurrentPage("input");
                  }}
                  className="w-full text-left text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  O que assistir?
                </button>
                <button
                  onClick={() => {
                    setInputValue("Para onde sair?");
                    setIsSidebarOpen(false);
                    setCurrentPage("input");
                  }}
                  className="w-full text-left text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Para onde sair?
                </button>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
