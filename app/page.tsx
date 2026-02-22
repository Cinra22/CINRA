export default function Home() {
  return (
    <main className="cinraStage">
      {/* soft “studio lights” */}
      <div className="cinraLight cinraLightLeft" />
      <div className="cinraLight cinraLightRight" />

      {/* subtle beam texture */}
      <div className="cinraBeams" />

      {/* logo lockup */}
      <div className="cinraLogo">
        <h1 className="cinraTitle">CINRA Studios</h1>
        <p className="cinraTag">CINEMATIC STORYTELLING STUDIO</p>
      </div>
    </main>
  );
}