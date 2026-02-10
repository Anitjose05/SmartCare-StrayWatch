const projectId = "YOUR_PROJECT_ID";
const publicAnonKey = "YOUR_PUBLIC_ANON_KEY";

export const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-0799a27e`;

export async function createReport(report) {
    const res = await fetch(`${API_BASE}/reports`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify(report),
    });

    return await res.json();
}

export async function getReports() {
    const res = await fetch(`${API_BASE}/reports`, {
        headers: { Authorization: `Bearer ${publicAnonKey}` },
    });

    return await res.json();
}

export async function updateReportStatus(id, status) {
    const res = await fetch(`${API_BASE}/reports/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ status }),
    });

    return await res.json();
}
