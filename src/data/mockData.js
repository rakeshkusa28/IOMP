export const mockIssues = [
  {
    id: "ISS-001",
    title: "Large Pothole on Main Road",
    description: "A huge pothole has formed near the village square, causing accidents during the night.",
    category: "Roads",
    status: "Pending",
    priority: "High",
    aiVerified: "Verified",
    aiSeverityScore: 92,
    complaintCount: 15,
    dateReported: "2026-04-25T10:30:00Z",
    location: { lat: 17.3278, lng: 78.2742 }, // Moinabad
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400",
    reporter: "Rahul Das",
    budgetAllocated: 50000,
    budgetSpent: 0
  },
  {
    id: "ISS-002",
    title: "Broken Water Pipe",
    description: "Water has been leaking for 3 days near the primary school. Drinking water supply is affected.",
    category: "Water",
    status: "In Progress",
    priority: "High",
    aiVerified: "Verified",
    aiSeverityScore: 88,
    complaintCount: 8,
    dateReported: "2026-04-26T08:15:00Z",
    location: { lat: 17.3592, lng: 78.3079 }, // Chilkur
    image: "https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=400",
    reporter: "Priya Sharma",
    budgetAllocated: 15000,
    budgetSpent: 5000
  },
  {
    id: "ISS-003",
    title: "Streetlight Not Working",
    description: "The streetlight near the old temple is completely broken.",
    category: "Electricity",
    status: "Pending",
    priority: "Low",
    aiVerified: "Fake",
    aiSeverityScore: 12,
    complaintCount: 1,
    dateReported: "2026-04-27T18:45:00Z",
    location: { lat: 17.3850, lng: 78.4867 }, // Hyderabad
    image: "https://images.unsplash.com/photo-1510255375496-d8d1797c27d4?auto=format&fit=crop&q=80&w=400",
    reporter: "Amit Kumar",
    budgetAllocated: 0,
    budgetSpent: 0
  },
  {
    id: "ISS-004",
    title: "Garbage Dump Overflowing",
    description: "The main garbage bin has not been cleared for a week. The smell is unbearable.",
    category: "Sanitation",
    status: "Completed",
    priority: "Medium",
    aiVerified: "Verified",
    aiSeverityScore: 65,
    complaintCount: 5,
    dateReported: "2026-04-20T14:20:00Z",
    location: { lat: 17.4326, lng: 78.4071 }, // Jubilee Hills, Hyderabad
    image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=400",
    afterImage: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400",
    reporter: "Sneha Roy",
    budgetAllocated: 5000,
    budgetSpent: 4500,
    completionDate: "2026-04-24T16:00:00Z"
  }
];

export const budgetData = {
  totalAllocated: 5000000,
  totalSpent: 3250000,
  departments: [
    { name: "Roads & Infrastructure", allocated: 2000000, spent: 1500000, color: "#4f46e5" },
    { name: "Water & Sanitation", allocated: 1500000, spent: 1200000, color: "#10b981" },
    { name: "Electricity", allocated: 800000, spent: 400000, color: "#f59e0b" },
    { name: "Healthcare", allocated: 700000, spent: 150000, color: "#ef4444" }
  ]
};
