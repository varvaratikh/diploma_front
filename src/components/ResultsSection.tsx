import { Card } from "@/components/ui/card";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface Source {
    text: string;
    verified: boolean;
}

interface ResultsSectionProps {
    verifiedSources: Source[];
    suspiciousSources: Source[];
}

const ResultsSection = ({ verifiedSources, suspiciousSources }: ResultsSectionProps) => {
    const total = verifiedSources.length + suspiciousSources.length;
    const percentage = Math.round((verifiedSources.length / total) * 100);

    return (
        <div className="space-y-6">
            <Card className="p-8 shadow-md bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                <div className="text-center">
                    <div className="text-6xl font-bold text-primary mb-4">
                        {percentage}%
                    </div>
                    <p className="text-xl font-medium text-foreground mb-2">
                        Достоверных источников
                    </p>
                    <p className="text-muted-foreground">
                        {verifiedSources.length} из {total} источников подтверждены
                    </p>
                </div>
            </Card>

            {verifiedSources.length > 0 && (
                <div>
                    <h3 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-success" />
                        Подтвержденные источники
                    </h3>
                    <div className="space-y-3">
                        {verifiedSources.map((source, index) => (
                            <Card
                                key={index}
                                className="p-4 shadow-sm border-l-4 border-l-success bg-success/5"
                            >
                                <p className="text-card-foreground">{source.text}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {suspiciousSources.length > 0 && (
                <div>
                    <h3 className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
                        <AlertCircle className="w-6 h-6 text-destructive" />
                        Сомнительные источники
                    </h3>
                    <div className="space-y-3">
                        {suspiciousSources.map((source, index) => (
                            <Card
                                key={index}
                                className="p-4 shadow-sm border-l-4 border-l-destructive bg-destructive/5"
                            >
                                <p className="text-card-foreground">{source.text}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResultsSection;
