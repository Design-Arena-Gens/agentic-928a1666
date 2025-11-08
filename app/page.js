import AlienScene from "./components/AlienScene";

export default function Page() {
  return (
    <main
      style={{
        width: "100%",
        maxWidth: "1100px",
        padding: "48px 32px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "32px"
      }}
    >
      <header
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          maxWidth: "760px"
        }}
      >
        <span
          style={{
            fontSize: "0.9rem",
            letterSpacing: "0.25rem",
            textTransform: "uppercase",
            color: "rgba(88, 255, 147, 0.8)"
          }}
        >
          AI Storyboard
        </span>
        <h1
          style={{
            fontSize: "3rem",
            lineHeight: 1.1,
            fontWeight: 700
          }}
        >
          Crying Alien Running From Humans
        </h1>
        <p
          style={{
            fontSize: "1.15rem",
            lineHeight: 1.6,
            color: "rgba(240, 244, 255, 0.74)"
          }}
        >
          Watch a stylized AI motion-painting of a fragile alien desperately
          escaping a group of humans wielding axes. Dynamic tears, cosmic
          lighting, and frantic movement sell the drama of the chase.
        </p>
      </header>
      <AlienScene />
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
          width: "100%"
        }}
      >
        <article
          style={{
            padding: "20px",
            borderRadius: "18px",
            background: "rgba(21, 27, 54, 0.75)",
            border: "1px solid rgba(88, 255, 147, 0.18)",
            backdropFilter: "blur(12px)"
          }}
        >
          <h2 style={{ fontSize: "1.25rem", marginBottom: "12px" }}>Alien</h2>
          <p style={{ lineHeight: 1.5, color: "rgba(240, 244, 255, 0.74)" }}>
            Emerald skin, trembling limbs, and a constant stream of glowing tears
            reveal his fear. His body hovers with elastic, almost weightless
            movement as he flees through the neon night.
          </p>
        </article>
        <article
          style={{
            padding: "20px",
            borderRadius: "18px",
            background: "rgba(21, 27, 54, 0.75)",
            border: "1px solid rgba(88, 255, 147, 0.18)",
            backdropFilter: "blur(12px)"
          }}
        >
          <h2 style={{ fontSize: "1.25rem", marginBottom: "12px" }}>Humans</h2>
          <p style={{ lineHeight: 1.5, color: "rgba(240, 244, 255, 0.74)" }}>
            Three determined chasers cut through the darkness, gripping brutal
            axes with glinting metal edges. Their relentless stride compresses
            space as they close in on their prey.
          </p>
        </article>
        <article
          style={{
            padding: "20px",
            borderRadius: "18px",
            background: "rgba(21, 27, 54, 0.75)",
            border: "1px solid rgba(88, 255, 147, 0.18)",
            backdropFilter: "blur(12px)"
          }}
        >
          <h2 style={{ fontSize: "1.25rem", marginBottom: "12px" }}>Atmosphere</h2>
          <p style={{ lineHeight: 1.5, color: "rgba(240, 244, 255, 0.74)" }}>
            A dark nebula sky, streaked starlight, and vibrating terrain amplify
            the sci-fi tension. Subtle parallax motion layers the scene to mimic
            a cinematic AI-generated video frame.
          </p>
        </article>
      </section>
    </main>
  );
}
