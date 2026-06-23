
export const getVotes = async (
    { group_id, from, to }:
        { group_id: string, from?: number, to?: number }):
    Promise<{ time: number[], series: { [key: string]: number[]; } }> => {
    const params = new URLSearchParams({
        group_id,
        from: from?.toString() ?? "",
        to: to?.toString() ?? "",
    });
    const response = await fetch(`/api/votes?${params.toString()}`);
    if (!response.ok) {
        throw new Error("Failed to fetch votes");
    }
    const data = await response.json();
    return data;
}

