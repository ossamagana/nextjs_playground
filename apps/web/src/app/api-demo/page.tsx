"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Clock, Copy, MessageSquare, Play } from "lucide-react";
import { useState } from "react";

export default function ApiDemoPage() {
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const makeRequest = async (
    endpoint: string,
    method: string = "GET",
    body?: any
  ) => {
    setLoading((prev) => ({ ...prev, [endpoint]: true }));

    try {
      const options: RequestInit = {
        method,
        headers: {
          "Content-Type": "application/json",
        },
      };

      if (body && method !== "GET") {
        options.body = JSON.stringify(body);
      }

      const response = await fetch(`/api/${endpoint}`, options);
      const data = await response.json();

      setResponses((prev) => ({
        ...prev,
        [endpoint]: {
          status: response.status,
          data,
          timestamp: new Date().toISOString(),
        },
      }));
    } catch (error) {
      setResponses((prev) => ({
        ...prev,
        [endpoint]: {
          status: "error",
          data: { error: "Network error" },
          timestamp: new Date().toISOString(),
        },
      }));
    } finally {
      setLoading((prev) => ({ ...prev, [endpoint]: false }));
    }
  };

  const apiEndpoints = [
    {
      id: "hello",
      title: "Hello API",
      description: "A simple greeting API that accepts GET and POST requests",
      method: "GET",
      endpoint: "hello",
      example: {
        get: "GET /api/hello?name=World",
        post: 'POST /api/hello with body: {"name": "World", "message": "Hello!"}',
      },
    },
    {
      id: "time",
      title: "Time API",
      description: "Get current time information in various formats",
      method: "GET",
      endpoint: "time",
      example: {
        get: "GET /api/time?timezone=UTC&format=detailed",
        post: 'POST /api/time with body: {"timestamp": 1640995200000}',
      },
    },
    {
      id: "users",
      title: "Users API",
      description: "CRUD operations for user management",
      method: "GET",
      endpoint: "users",
      example: {
        get: "GET /api/users?page=1&limit=10&status=active&search=john",
        post: 'POST /api/users with body: {"name": "John", "email": "john@example.com"}',
      },
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">API Demo</h1>
          <p className="text-muted-foreground">
            Testa le API endpoints del progetto Next.js
          </p>
        </div>

        <Tabs defaultValue="hello" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="hello">Hello API</TabsTrigger>
            <TabsTrigger value="time">Time API</TabsTrigger>
            <TabsTrigger value="users">Users API</TabsTrigger>
          </TabsList>

          {apiEndpoints.map((api) => (
            <TabsContent key={api.id} value={api.id} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <span>{api.title}</span>
                    <Badge variant="outline">{api.method}</Badge>
                  </CardTitle>
                  <CardDescription>{api.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* GET Request */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">GET Request</h4>
                      <Button
                        onClick={() => makeRequest(api.endpoint, "GET")}
                        disabled={loading[api.endpoint]}
                        size="sm"
                      >
                        {loading[api.endpoint] ? (
                          <Clock className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Play className="mr-2 h-4 w-4" />
                        )}
                        Test GET
                      </Button>
                    </div>

                    <div className="bg-muted p-4 rounded-lg">
                      <code className="text-sm">{api.example.get}</code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2"
                        onClick={() =>
                          copyToClipboard(api.example.get, `${api.id}-get`)
                        }
                      >
                        {copied === `${api.id}-get` ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* POST Request */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">POST Request</h4>
                      <Button
                        onClick={() => {
                          const body =
                            api.id === "hello"
                              ? { name: "World", message: "Hello!" }
                              : api.id === "time"
                              ? { timestamp: 1705312200000 }
                              : {
                                  name: "John Doe",
                                  email: "john@example.com",
                                  role: "Developer",
                                };
                          makeRequest(api.endpoint, "POST", body);
                        }}
                        disabled={loading[api.endpoint]}
                        size="sm"
                      >
                        {loading[api.endpoint] ? (
                          <Clock className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Play className="mr-2 h-4 w-4" />
                        )}
                        Test POST
                      </Button>
                    </div>

                    <div className="bg-muted p-4 rounded-lg">
                      <code className="text-sm">{api.example.post}</code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-2"
                        onClick={() =>
                          copyToClipboard(api.example.post, `${api.id}-post`)
                        }
                      >
                        {copied === `${api.id}-post` ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Response */}
                  {responses[api.endpoint] && (
                    <div className="space-y-4">
                      <h4 className="font-medium">Response</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Badge
                            variant={
                              responses[api.endpoint].status === "error"
                                ? "destructive"
                                : "default"
                            }
                          >
                            {responses[api.endpoint].status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {responses[api.endpoint].timestamp}
                          </span>
                        </div>
                        <div className="bg-muted p-4 rounded-lg">
                          <pre className="text-sm overflow-x-auto">
                            {JSON.stringify(
                              responses[api.endpoint].data,
                              null,
                              2
                            )}
                          </pre>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="mt-2"
                            onClick={() =>
                              copyToClipboard(
                                JSON.stringify(
                                  responses[api.endpoint].data,
                                  null,
                                  2
                                ),
                                `${api.id}-response`
                              )
                            }
                          >
                            {copied === `${api.id}-response` ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                            Copy Response
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* API Documentation */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>API Documentation</CardTitle>
            <CardDescription>
              Documentazione completa delle API endpoints
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {apiEndpoints.map((api) => (
                <div key={api.id} className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-lg">{api.title}</h4>
                  <p className="text-muted-foreground mb-2">
                    {api.description}
                  </p>
                  <div className="space-y-2">
                    <div>
                      <strong>GET:</strong>{" "}
                      <code className="bg-muted px-2 py-1 rounded text-sm">
                        {api.example.get}
                      </code>
                    </div>
                    <div>
                      <strong>POST:</strong>{" "}
                      <code className="bg-muted px-2 py-1 rounded text-sm">
                        {api.example.post}
                      </code>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Usage Tips */}
        <Alert className="mt-8">
          <MessageSquare className="h-4 w-4" />
          <AlertTitle>Usage Tips</AlertTitle>
          <AlertDescription>
            <ul className="mt-2 space-y-1">
              <li>
                • Usa i pulsanti "Test GET/POST" per testare le API direttamente
              </li>
              <li>
                • Copia gli esempi di codice per utilizzarli nelle tue
                applicazioni
              </li>
              <li>• Le risposte vengono mostrate in tempo reale</li>
              <li>• Tutte le API supportano CORS per sviluppo</li>
            </ul>
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
