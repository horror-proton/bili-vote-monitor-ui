import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import { type EChartsOption } from "echarts";

import { getVotes } from "./api";
import { CallbackDataParams } from "echarts/types/dist/shared";


const VotePlot: React.FC<{
    group_id: string;
    title?: string;
    subtitle?: string;
    startTime?: number;
    refreshNonce?: number;
    onPendingChange?: (isPending: boolean) => void;
}> = ({ group_id, title, subtitle, startTime, refreshNonce, onPendingChange }) => {
    const chartRef = useRef<HTMLDivElement | null>(null);
    const chartInstanceRef = useRef<ReturnType<typeof echarts.init> | null>(null);

    useEffect(() => {
        if (!chartRef.current) {
            return;
        }

        const chart = echarts.init(chartRef.current, null, { renderer: "svg" });
        chartInstanceRef.current = chart;

        chart.setOption({
            animation: false,
            backgroundColor: "transparent",
            title: {
                text: title,
                subtext: subtitle,
                left: "center",
            },
            tooltip: {
                trigger: 'axis',
                formatter: function(params: CallbackDataParams) {
                    const items = Array.isArray(params) ? params : [params];
                    const sorted = [...items].sort((a, b) => b.value[1] - a.value[1]); // desc

                    return [
                        items[0].axisValueLabel,
                        ...sorted.map((item, i) => `${(i + 1)}: ${item.marker}${item.seriesName}: ${item.value[1]}`)
                    ].join('<br/>');
                }
            },
            grid: {
                left: 24,
                right: 150,
                top: 88,
                bottom: 88,
            },
            xAxis: [{
                type: "time",
                boundaryGap: false,
                /*
                axisLabel: {
                    formatter: (value) => echarts.time.format(Number(value) * 1000, '{HH}:{mm}:{ss}', false)
                },
                */
                axisLine: {
                    lineStyle: {
                        color: "#94a3b8",
                    },
                },
            }],
            yAxis: {
                type: "value",
                name: "Votes",
                // min: 'dataMin',
                scale: true,
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: "#94a3b8",
                    },
                },
                splitLine: {
                    lineStyle: {
                        color: "#e2e8f0",
                    },
                },
            },
            series: [],
            dataZoom: [
                {
                    start: 10,
                    end: 100,
                },
                {
                    type: 'inside',
                    yAxisIndex: 0,
                    filterMode: 'none',
                    start: 80,
                    end: 100,
                }
            ],
            legend: {
                type: "scroll",
                orient: 'vertical',
                selector: true,
                // selected: selected,
                right: 10,
                top: 60,
                bottom: 20,
            },
        } as EChartsOption);

        const handleResize = () => chart.resize();
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            chart.dispose();
            chartInstanceRef.current = null;
        };
    }, []);


    useEffect(() => {
        let isCurrent = true;

        onPendingChange?.(true);

        getVotes({ group_id: group_id, from: startTime }).then((data) => {
            const chart = chartInstanceRef.current;
            if (!isCurrent || !chart) {
                return;
            }

            const labels = data.time.map((ts) => ts * 1000);

            const series = Object.entries(data.series).map(([name, values]) => {
                values = values.map((v, i) => v === 0 && i > 0 ? values[i - 1] : v);
                return {
                    name,
                    type: "line",
                    data: labels.map((ts, i) => [ts, values[i]]),
                    symbol: "none",
                }
            });
            series.sort((a, b) => (b.data.at(-1) ?? [0, 0])[1] - (a.data.at(-1) ?? [0, 0])[1]);

            const legend_data = series.map(s => s.name);

            chart.setOption({
                title: {
                    text: title,
                    subtext: subtitle,
                    left: "center",
                },
                xAxis: [{
                    data: labels,
                }],
                series: series,
                legend: {
                    type: "scroll",
                    orient: 'vertical',
                    selector: true,
                    data: legend_data,
                    // selected: selected,
                    right: 10,
                    top: 60,
                    bottom: 20,
                },
            } as EChartsOption, {
                replaceMerge: ["series", "legend"],
            });
        })
            .catch((error) => {
                if (isCurrent) {
                    console.error("Failed to fetch vote data", error);
                }
            })
            .finally(() => {
                if (isCurrent) {
                    onPendingChange?.(false);
                }
            });

        return () => {
            isCurrent = false;
        };
    }, [group_id, startTime, title, subtitle, refreshNonce, onPendingChange]);


    return (<div ref={chartRef} style={{
        width: "100%", height: 820
    }} />);

}

export default VotePlot
