"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  businessLogicService,
  DashboardStats,
  UserAnalytics,
} from "@nextjs-playground/api-layer";
import { useEffect, useState } from "react";

export default function ApiLayerDemoPage() {
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(
    null
  );
  const [userAnalytics, setUserAnalytics] = useState<UserAnalytics | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardStats = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await businessLogicService.getDashboardStats();

      if (response.success) {
        setDashboardStats(response.data);
      } else {
        setError(response.message || "Failed to fetch dashboard stats");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserAnalytics = async (userId: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await businessLogicService.getUserAnalytics(userId);

      if (response.success) {
        setUserAnalytics(response.data);
      } else {
        setError(response.message || "Failed to fetch user analytics");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          API Layer Demo - BFF & Data Layer
        </h1>

        {/* Dashboard Stats */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Dashboard Statistics</CardTitle>
            <CardDescription>
              Statistiche aggregate ottenute tramite Business Logic Layer
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading && !dashboardStats ? (
              <div className="text-center py-8">Loading...</div>
            ) : error ? (
              <div className="text-center py-8 text-red-500">{error}</div>
            ) : dashboardStats ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {dashboardStats.totalUsers}
                  </div>
                  <div className="text-sm text-blue-800">Total Users</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {dashboardStats.totalPosts}
                  </div>
                  <div className="text-sm text-green-800">Total Posts</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {dashboardStats.publishedPosts}
                  </div>
                  <div className="text-sm text-purple-800">Published</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {dashboardStats.draftPosts}
                  </div>
                  <div className="text-sm text-orange-800">Drafts</div>
                </div>
              </div>
            ) : null}

            <div className="mt-4">
              <Button onClick={fetchDashboardStats} disabled={loading}>
                Refresh Stats
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* User Analytics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>User Analytics</CardTitle>
            <CardDescription>
              Analytics per utente specifico tramite Business Logic Layer
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Button
                onClick={() => fetchUserAnalytics("user-1")}
                disabled={loading}
                variant="outline"
              >
                User 1 Analytics
              </Button>
              <Button
                onClick={() => fetchUserAnalytics("user-2")}
                disabled={loading}
                variant="outline"
              >
                User 2 Analytics
              </Button>
            </div>

            {userAnalytics && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-xl font-bold">
                    {userAnalytics.userName}
                  </div>
                  <div className="text-sm text-gray-600">User Name</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {userAnalytics.totalPosts}
                  </div>
                  <div className="text-sm text-blue-800">Total Posts</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {userAnalytics.publishedPosts}
                  </div>
                  <div className="text-sm text-green-800">Published</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">
                    {userAnalytics.draftPosts}
                  </div>
                  <div className="text-sm text-orange-800">Drafts</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Architecture Explanation */}
        <Card>
          <CardHeader>
            <CardTitle>🏗️ API Layer Architecture</CardTitle>
            <CardDescription>
              Struttura del Backend for Frontend (BFF) e Data Layer
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">
                  📡 API Client
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Gestisce le chiamate HTTP</li>
                  <li>• Error handling centralizzato</li>
                  <li>• Response formatting</li>
                  <li>• Request/Response interceptors</li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">
                  🗄️ Data Layer
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Servizi per dominio (User, Post)</li>
                  <li>• CRUD operations</li>
                  <li>• Type safety</li>
                  <li>• API abstraction</li>
                </ul>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">
                  🧠 Business Logic
                </h4>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>• Logica di business complessa</li>
                  <li>• Validazioni</li>
                  <li>• Aggregazioni dati</li>
                  <li>• Coordinamento servizi</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">
                🎯 Vantaggi:
              </h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>
                  • <strong>Separazione delle responsabilità</strong>: Ogni
                  layer ha un compito specifico
                </li>
                <li>
                  • <strong>Riusabilità</strong>: I servizi possono essere usati
                  in più componenti
                </li>
                <li>
                  • <strong>Testabilità</strong>: Ogni layer può essere testato
                  indipendentemente
                </li>
                <li>
                  • <strong>Manutenibilità</strong>: Modifiche isolate per layer
                </li>
                <li>
                  • <strong>Type Safety</strong>: TypeScript per tutta la catena
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
