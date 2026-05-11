export default function AnniversaryApp() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f5efff] via-[#efe7ff] to-[#fff7fc] text-[#5e4b73] overflow-hidden font-sans">
      {/* Fondo */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 text-5xl animate-pulse">✦</div>
        <div className="absolute top-32 right-20 text-3xl animate-bounce">♡</div>
        <div className="absolute bottom-20 left-16 text-4xl animate-pulse">✿</div>
        <div className="absolute bottom-40 right-10 text-5xl animate-pulse">☾</div>
      </div>

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative">
        <div className="bg-white/60 backdrop-blur-md rounded-[40px] p-6 shadow-2xl max-w-md border border-white/70">
          <p className="text-sm tracking-[4px] uppercase text-[#9d89c7] mb-3">
            17 Mayo 2026
          </p>

          <h1 className="text-5xl font-bold leading-tight mb-5 text-[#71538f]">
            Wiwi & Goldo
          </h1>

          <p className="text-lg leading-relaxed text-[#6f6185]">
            “En cualquier universo,
            <br />
            siempre terminaría encontrándote.”
          </p>

          <div className="mt-8 rotate-[-4deg] bg-white p-3 rounded-3xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1200&auto=format&fit=crop"
              className="rounded-2xl object-cover h-72 w-full"
            />
            <p className="mt-3 text-sm text-[#8c78a8]">
              Nuestro pequeño universo ✿
            </p>
          </div>

          <button className="mt-8 bg-[#cbb4ff] hover:bg-[#b79cf5] transition-all px-6 py-3 rounded-full text-white shadow-lg text-lg">
            Entrar a nuestra historia ♡
          </button>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl text-center font-bold mb-14 text-[#6e5790]">
          Nuestra historia ✦
        </h2>

        <div className="mb-10 text-center">
          <p className="text-lg text-[#7c6c96] leading-relaxed">
            3 años contigo y todavía sigues siendo
            <br />
            la persona más bonita que he conocido.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              title: "La mejor tarde",
              text: "Desde ese día supe que quería quedarme contigo.",
            },
            {
              title: "Tus ojos",
              text: "Tus ojos siguen siendo mi lugar favorito.",
            },
            {
              title: "3 años",
              text: "Y todavía sigues haciéndome sentir nervioso.",
            },
            {
              title: "Wiwi",
              text: "Mi lugar seguro, mi paz y mi persona favorita.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/70 rounded-[35px] p-5 shadow-xl rotate-[-2deg] hover:rotate-0 transition-all"
            >
              <div className="bg-[#f4ecff] rounded-3xl h-64 mb-5 overflow-hidden shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop"
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-700"
                />
              </div>

              <h3 className="text-2xl font-semibold mb-2 text-[#6e5790]">
                {item.title}
              </h3>

              <p className="text-[#6f6185] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CARTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-lg rounded-[40px] p-8 shadow-2xl border border-white">
          <p className="text-center text-sm tracking-[4px] uppercase text-[#a48bcf] mb-4">
            Carta para Wiwi 💌
          </p>

          <h2 className="text-4xl text-center font-bold mb-10 text-[#71538f]">
            Abre cuando me extrañes
          </h2>

          <div className="space-y-5 text-lg leading-9 text-[#67597f]">
            <p>
              Wiwi…
            </p>

            <p>
              Gracias por convertir mis días normales en recuerdos que nunca
              quiero olvidar.
            </p>

            <p>
              A veces me pongo a pensar en todo lo que hemos vivido y todavía no
              entiendo cómo tuve tanta suerte de encontrarte.
            </p>

            <p>
              Tus ojos, tu voz, tu risa, tus pequeños detalles… todo de ti se
              volvió hogar para mí.
            </p>

            <p>
              Y aunque existieran mil universos diferentes, estoy seguro de que
              volvería a enamorarme de ti en todos.
            </p>

            <p>
              Quiero seguir celebrando aniversarios contigo, seguir abrazándote,
              seguir escuchando tus problemas, seguir haciendo recuerdos tontos
              contigo.
            </p>

            <p>
              Porque mi sueño no estaría completo si no estás en él.
            </p>

            <p className="text-right text-2xl mt-10 text-[#8c72b7]">
              — Goldo ♡
            </p>
          </div>
        </div>
      </section>

      {{/* GALERÍA */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-14 text-[#6d5890]">
          Mi niña bonita ✿
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1200&auto=format&fit=crop",
          ].map((img, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-[30px] shadow-2xl rotate-[-2deg] hover:rotate-0 hover:scale-[1.02] transition-all duration-500"
            >
              <img
                src={img}
                className="rounded-2xl h-80 w-full object-cover"
              />

              <p className="mt-4 text-center text-[#7d6d98] text-sm leading-relaxed">
                {i === 0 && "Tus ojos siguen siendo mi lugar favorito."}
                {i === 1 && "Contigo incluso los días normales se sienten mágicos."}
                {i === 2 && "La niña más bonita del universo."}
                {i === 3 && "Gracias por existir, Wiwi."}
                {i === 4 && "Mi sueño no estaría completo sin ti."}
                {i === 5 && "Siempre tú, en cualquier vida."}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PLAYLIST */}}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-5 text-[#6d5890]">
          Nuestra canción ✿
        </h2>

        <p className="mb-10 text-lg text-[#7a6b91]">
          “Dimple — BTS”
        </p>

        <div className="bg-white/70 rounded-[35px] p-8 shadow-xl">
          <div className="text-7xl mb-6">♫</div>

          <p className="text-xl leading-relaxed text-[#6f6185]">
            Cada vez que escuche esta canción,
            <br />
            quiero recordar lo bonito que es amarte.
          </p>
        </div>
      </section>

      {/* FINAL */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-[#cab2ff]/30 to-transparent"></div>

        <div className="relative z-10 max-w-3xl">
          <div className="text-6xl mb-8 animate-pulse">☾</div>

          <h2 className="text-5xl font-bold leading-tight text-[#6c568c] mb-8">
            Feliz aniversario,
            <br />
            Wiwi ♡
          </h2>

          <p className="text-2xl leading-relaxed text-[#726381] mb-10">
            Gracias por estos 3 años.
            <br />
            Gracias por quedarte.
            <br />
            Gracias por existir.
          </p>

          <div className="bg-white/70 rounded-[40px] p-8 shadow-2xl inline-block">
            <p className="text-xl leading-10 text-[#705e88]">
              “Y si algún día vuelvo a nacer,
              <br />
              espero volver a encontrarte
              <br />
              para enamorarme de ti otra vez.”
            </p>
          </div>

          <div className="mt-12 text-5xl animate-bounce">
            ♡ ✦ ✿ ☾
          </div>
        </div>
      </section>
    </div>
  );
}
