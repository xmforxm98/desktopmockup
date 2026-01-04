export interface Station {
    name: string;
    status: "Crowded" | "Moderate" | "Normal" | "Busy";
    color: string;
}

export const stations: Station[] = [
    { name: "Dubai Mall", status: "Crowded", color: "#ff5794" },
    { name: "Burj Khalifa", status: "Moderate", color: "#ffb800" },
    { name: "Airport Terminal 3", status: "Moderate", color: "#ffb800" },
    { name: "Union", status: "Normal", color: "#00f5fb" },
    { name: "Al Ras", status: "Normal", color: "#00f5fb" },
    { name: "Al Ghubaiba", status: "Moderate", color: "#ffb800" },
    { name: "Creek", status: "Busy", color: "#ff5794" },
];

export const passengerTrend = [
    { name: "06:00", count: 42000 },
    { name: "08:00", count: 125000 },
    { name: "10:00", count: 85000 },
    { name: "12:00", count: 95000 },
    { name: "14:00", count: 110000 },
    { name: "16:00", count: 135000 },
    { name: "18:00", count: 158000 },
    { name: "20:00", count: 120000 },
    { name: "22:00", count: 85000 },
    { name: "00:00", count: 32000 },
];

export const travelTimes = [
    { route: "Airport to Dubai Mall", time: "22 mins", trend: "+2.2%" },
    { route: "Union to Etisalat", time: "15 mins", trend: "+2.3%" },
    { route: "Burj Khalifa to Al Ras", time: "18 mins", trend: "+2.8%" },
    { route: "Mall of Emirates to Expo", time: "34 mins", trend: "+1.5%" },
];

export const dailyMetroData = [
    { date: "Oct 01", line1: 85000, line2: 64000 },
    { date: "Oct 04", line1: 92000, line2: 70000 },
    { date: "Oct 08", line1: 78000, line2: 58000 },
    { date: "Oct 12", line1: 105000, line2: 82000 },
    { date: "Oct 16", line1: 115000, line2: 95000 },
    { date: "Oct 20", line1: 125000, line2: 102000 },
    { date: "Oct 24", line1: 95000, line2: 78000 },
    { date: "Oct 28", line1: 142000, line2: 115000 },
    { date: "Nov 01", line1: 155000, line2: 125000 },
    { date: "Nov 05", line1: 118000, line2: 98000 },
    { date: "Nov 10", line1: 135000, line2: 110000 },
    { date: "Nov 15", line1: 145000, line2: 122000 },
];
