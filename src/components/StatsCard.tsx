import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: "increase" | "decrease";
    period: string;
  };
  icon?: React.ReactNode;
  progress?: number;
  description?: string;
  trend?: "up" | "down" | "neutral";
}

export function StatsCard({
  title,
  value,
  change,
  icon,
  progress,
  description,
  trend,
}: StatsCardProps) {
  const getTrendIcon = () => {
    if (trend === "up")
      return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (trend === "down")
      return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Activity className="h-4 w-4 text-muted-foreground" />;
  };

  const getChangeColor = (type: "increase" | "decrease") => {
    return type === "increase" ? "text-green-600" : "text-red-600";
  };

  const getChangeIcon = (type: "increase" | "decrease") => {
    return type === "increase" ? (
      <ArrowUpRight className="h-3 w-3" />
    ) : (
      <ArrowDownRight className="h-3 w-3" />
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </CardHeader>

      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">
              {typeof value === "number" ? value.toLocaleString() : value}
            </div>
            {trend && <div className="flex items-center">{getTrendIcon()}</div>}
          </div>

          {change && (
            <div className="flex items-center space-x-1">
              <Badge
                variant="outline"
                className={`text-xs ${getChangeColor(change.type)}`}
              >
                <span className="flex items-center">
                  {getChangeIcon(change.type)}
                  <span className="ml-1">{Math.abs(change.value)}%</span>
                </span>
              </Badge>
              <span className="text-xs text-muted-foreground">
                {change.period}
              </span>
            </div>
          )}

          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}

          {progress !== undefined && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Componenti predefiniti per diversi tipi di statistiche
export function RevenueStatsCard({
  value,
  change,
  progress,
}: {
  value: number;
  change?: { value: number; type: "increase" | "decrease"; period: string };
  progress?: number;
}) {
  return (
    <StatsCard
      title="Total Revenue"
      value={`$${value.toLocaleString()}`}
      change={change}
      icon={<DollarSign className="h-4 w-4" />}
      progress={progress}
      trend={
        change?.type === "increase"
          ? "up"
          : change?.type === "decrease"
          ? "down"
          : "neutral"
      }
    />
  );
}

export function UsersStatsCard({
  value,
  change,
  progress,
}: {
  value: number;
  change?: { value: number; type: "increase" | "decrease"; period: string };
  progress?: number;
}) {
  return (
    <StatsCard
      title="Total Users"
      value={value.toLocaleString()}
      change={change}
      icon={<Users className="h-4 w-4" />}
      progress={progress}
      trend={
        change?.type === "increase"
          ? "up"
          : change?.type === "decrease"
          ? "down"
          : "neutral"
      }
    />
  );
}

export function SalesStatsCard({
  value,
  change,
  progress,
}: {
  value: number;
  change?: { value: number; type: "increase" | "decrease"; period: string };
  progress?: number;
}) {
  return (
    <StatsCard
      title="Sales"
      value={value.toLocaleString()}
      change={change}
      icon={<ShoppingCart className="h-4 w-4" />}
      progress={progress}
      trend={
        change?.type === "increase"
          ? "up"
          : change?.type === "decrease"
          ? "down"
          : "neutral"
      }
    />
  );
}
