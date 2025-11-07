import http from "./http";
import type { DashboardData } from "../types/dashboard";

export async function getDashboardData(): Promise<DashboardData> {
  const { data } = await http.get<DashboardData>("/dashboard");
  return data;
}
