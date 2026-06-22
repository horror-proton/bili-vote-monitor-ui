import VotePlot from "./VotePlot"

function App() {
    return (
        <main
            style={{
                minHeight: "100vh",
                display: "grid",
                placeItems: "center",
                padding: "32px 16px",
                background:
                    "radial-gradient(circle at top, rgba(45, 212, 191, 0.18), transparent 32%), linear-gradient(180deg, #f8fafc 0%, #ecfeff 100%)",
            }}
        >
            <section
                style={{
                    width: "100%",
                    borderRadius: 24,
                    padding: 24,
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.12)",
                    backdropFilter: "blur(12px)",
                }}
            >
                <div style={{ marginBottom: 16 }}>
                    <h1
                        style={{
                            margin: "8px 0 0",
                            fontSize: "clamp(28px, 4vw, 44px)",
                            lineHeight: 1.1,
                            color: "#0f172a",
                        }}
                    >
                        师徒杯投票情况
                    </h1>
                </div>
                <VotePlot title="徒弟组" />
            </section>
        </main>
    );
}

export default App;
