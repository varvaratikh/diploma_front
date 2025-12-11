import { useState } from "react";
import Header from "@/components/Header";
import InputSection from "@/components/InputSection";
import LoadingState from "@/components/LoadingState";
import ResultsSection from "@/components/ResultsSection";
import Footer from "@/components/Footer";

interface Source {
    text: string;
    verified: boolean;
}

const Index = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<{
        verified: Source[];
        suspicious: Source[];
    } | null>(null);

    const handleAnalyze = async (input: string, file?: File) => {
        setIsLoading(true);
        setResults(null);

        try {
            if (file) {
                const fd = new FormData();
                fd.append("file", file);
                const res = await fetch("http://localhost:8000/api/analyze", { method: "POST", body: fd });
                if (!res.ok) {
                    const text = await res.text().catch(() => "Server error");
                    throw new Error(text || "Server error");
                }
                const json = await res.json();
                setResults(json);
            } else {
                const fd = new FormData();
                input
                    .split("\n")
                    .map(r => r.trim())
                    .filter(Boolean)
                    .forEach(line => fd.append("reference", line));
                const res = await fetch("http://localhost:8000/api/analyze", { method: "POST", body: fd });
                if (!res.ok) {
                    const text = await res.text().catch(() => "Server error");
                    throw new Error(text || "Server error");
                }
                const json = await res.json();
                setResults(json);
            }
        } catch (err: any) {
            console.error(err);
            setResults({
                verified: [],
                suspicious: [
                    {
                        text: `Ошибка: ${err?.message || "Не удалось связаться с сервером"}`,
                        verified: false,
                        reason: "backend_error",
                        candidates: [],
                    } as any,
                ],
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setResults(null);
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />

            <main className="flex-1 container mx-auto px-6 py-12">
                <div className="max-w-4xl mx-auto space-y-8">
                    {!isLoading && !results && (
                        <InputSection onAnalyze={handleAnalyze} />
                    )}

                    {isLoading && <LoadingState />}

                    {results && !isLoading && (
                        <>
                            <ResultsSection
                                verifiedSources={results.verified}
                                suspiciousSources={results.suspicious}
                            />
                            <div className="flex justify-center">
                                <button
                                    onClick={handleReset}
                                    className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                                >
                                    Проверить другие источники
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Index;
