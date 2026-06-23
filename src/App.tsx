import { useState } from "react";
import VotePlot from "./VotePlot"

const plotOptions = [
    { group_id: "24ERA1wloghvtgl00", title: "徒弟组" },
    { group_id: "24ERA1wloghvtc600", title: "师傅组" },
];

function App() {
    const [selectedGroupId, setSelectedGroupId] = useState(plotOptions[0].group_id);
    const selectedPlot = plotOptions.find((plot) => plot.group_id === selectedGroupId) ?? plotOptions[0];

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
                    boxSizing: "border-box",
                    width: "max(640px,100%)",
                    borderRadius: 24,
                    padding: 24,
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.12)",
                    backdropFilter: "blur(12px)",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                        marginBottom: 16,
                    }}
                >
                    <h1
                        style={{
                            margin: "8px 0 0",
                            fontSize: "clamp(28px, 4vw, 44px)",
                            lineHeight: 1.1,
                            color: "#0f172a",
                        }}
                    >
                        师徒杯投票监控
                    </h1>
                </div>
                <label
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 18,
                        color: "#334155",
                        fontSize: 15,
                        fontWeight: 600,
                    }}
                >
                    选择分组
                    <select
                        value={selectedGroupId}
                        onChange={(event) => setSelectedGroupId(event.target.value)}
                        style={{
                            minWidth: 140,
                            border: "1px solid #cbd5e1",
                            borderRadius: 12,
                            padding: "8px 36px 8px 12px",
                            backgroundColor: "#ffffff",
                            color: "#0f172a",
                            fontSize: 15,
                            fontWeight: 600,
                            boxShadow: "0 8px 18px rgba(15, 23, 42, 0.08)",
                        }}
                    >
                        {plotOptions.map((plot) => (
                            <option key={plot.group_id} value={plot.group_id}>
                                {plot.title}
                            </option>
                        ))}
                    </select>
                </label>
                <VotePlot
                    group_id={selectedPlot.group_id}
                    title={selectedPlot.title}
                />
            </section>
        </main>
    );
}

export default App
