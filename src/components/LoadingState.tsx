import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

const LoadingState = () => {
    return (
        <Card className="p-12 shadow-md">
            <div className="flex flex-col items-center justify-center space-y-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-lg font-medium text-foreground">
                    Анализируем источники...
                </p>
                <p className="text-sm text-muted-foreground">
                    Это может занять несколько секунд
                </p>
            </div>
        </Card>
    );
};

export default LoadingState;
