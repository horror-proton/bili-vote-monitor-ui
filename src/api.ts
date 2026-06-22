
export const getVotes = async (group_id: string): Promise<{ time: number[], series: { [key: string]: number[]; } }> => {
    const response = await fetch(`/api/votes?group_id=${group_id}`);
    if (!response.ok) {
        throw new Error("Failed to fetch votes");
    }
    const data = await response.json();
    return data;
}

