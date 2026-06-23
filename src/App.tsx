import { useState } from "react";
import VotePlot from "./VotePlot"

const plotOptions = [
    { group_id: "24ERA1wloghvtgl00", title: "徒弟组" },
    { group_id: "24ERA1wloghvtc600", title: "师傅组" },
];

const timeRangeOptions = [
    { seconds: 20 * 60, label: "Last 20m" },
    { seconds: 1 * 60 * 60, label: "Last 1h" },
    { seconds: 3 * 60 * 60, label: "Last 3h" },
    { seconds: 6 * 60 * 60, label: "Last 6h" },
    { seconds: 12 * 60 * 60, label: "Last 12h" },
    { seconds: 24 * 60 * 60, label: "Last 24h" },
    { seconds: 48 * 60 * 60, label: "Last 48h" },
];

function App() {
    const [selectedGroupId, setSelectedGroupId] = useState(plotOptions[0].group_id);
    const [selectedSeconds, setSelectedSeconds] = useState(20 * 60);
    const [refreshCount, setRefreshCount] = useState(0);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const selectedPlot = plotOptions.find((plot) => plot.group_id === selectedGroupId) ?? plotOptions[0];
    const startTime = Math.floor(Date.now() / 1000) - selectedSeconds;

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
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 0,
                        marginBottom: 10,
                    }}
                >
                    {timeRangeOptions.map((item) => {
                        const isSelected = selectedSeconds === item.seconds;

                        return (
                            <button
                                key={item.seconds}
                                type="button"
                                onClick={() => setSelectedSeconds(item.seconds)}
                                style={{
                                    border: `1px solid ${isSelected ? "#0891b2" : "#cbd5e1"}`,
                                    borderRadius: 0,
                                    padding: "8px 14px",
                                    backgroundColor: isSelected ? "#0891b2" : "#ffffff",
                                    color: isSelected ? "#ffffff" : "#334155",
                                    fontSize: 14,
                                    fontWeight: 700,
                                    cursor: "pointer",
                                    boxShadow: isSelected
                                        ? "0 10px 18px rgba(8, 145, 178, 0.22)"
                                        : "0 8px 18px rgba(15, 23, 42, 0.08)",
                                }}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                    <button
                        type="button"
                        disabled={isRefreshing}
                        onClick={() => setRefreshCount((count) => count + 1)}
                        style={{
                            flex: "0 0 auto",
                            border: "1px solid #0891b2",
                            borderRadius: 0,
                            padding: "9px 14px",
                            color: "#ffffff",
                            backgroundColor: "#0e7490",
                            fontSize: 14,
                            fontWeight: 700,
                            cursor: isRefreshing ? "not-allowed" : "pointer",
                            opacity: isRefreshing ? 0.55 : 1,
                            boxShadow: "0 8px 18px rgba(15, 23, 42, 0.08)",
                        }}
                    >
                        Refresh
                    </button>
                </div>
                <VotePlot
                    group_id={selectedPlot.group_id}
                    title={selectedPlot.title}
                    startTime={startTime}
                    refreshNonce={refreshCount}
                    onPendingChange={setIsRefreshing}
                />
            </section>
        </main>
    );
}

export default App
