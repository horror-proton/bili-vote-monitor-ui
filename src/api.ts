
export const getVotes = async (): Promise<{ time: number[], series: { [key: string]: number[]; } }> => {
    const response = await fetch("/api/votes");
    if (!response.ok) {
        throw new Error("Failed to fetch votes");
    }
    const data = await response.json();
    return data;
}

