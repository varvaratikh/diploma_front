import { useState, useCallback } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InputSectionProps {
    onAnalyze: (input: string, file?: File) => void;
}

const InputSection = ({ onAnalyze }: InputSectionProps) => {
    const [reference, setReference] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const { toast } = useToast();

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile && (droppedFile.type === "application/pdf" || droppedFile.type === "text/plain")) {
            setFile(droppedFile);
            setReference("");
            toast({
                title: "Файл загружен",
                description: `${droppedFile.name} готов к анализу`,
            });
        } else {
            toast({
                title: "Неверный формат",
                description: "Пожалуйста, загрузите PDF или TXT файл",
                variant: "destructive",
            });
        }
    }, [toast]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setReference("");
            toast({
                title: "Файл загружен",
                description: `${selectedFile.name} готов к анализу`,
            });
        }
    };

    const handleAnalyze = () => {
        if (file) {
            onAnalyze("", file);
        } else if (reference.trim()) {
            onAnalyze(reference);
        }
    };

    const isDisabled = !reference.trim() && !file;

    return (
        <Card className="p-8 shadow-md">
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Введите один или несколько источников
                    </label>
                    <Textarea
                        value={reference}
                        onChange={(e) => {
                            setReference(e.target.value);
                            if (file) setFile(null);
                        }}
                        placeholder="Например: Иванов И.И. Основы научных исследований. М.: Наука, 2020. 350 с."
                        className="min-h-[40vh] resize-none"
                        disabled={!!file}
                    />
                </div>

                {/*<div className="relative">*/}
                {/*    <div className="flex items-center gap-4 mb-4">*/}
                {/*        <div className="flex-1 h-px bg-border" />*/}
                {/*        <span className="text-sm text-muted-foreground">или</span>*/}
                {/*        <div className="flex-1 h-px bg-border" />*/}
                {/*    </div>*/}

                {/*    <div*/}
                {/*        onDragOver={handleDragOver}*/}
                {/*        onDragLeave={handleDragLeave}*/}
                {/*        onDrop={handleDrop}*/}
                {/*        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${*/}
                {/*            isDragging*/}
                {/*                ? "border-primary bg-primary/5"*/}
                {/*                : "border-border hover:border-primary/50"*/}
                {/*        }`}*/}
                {/*    >*/}
                {/*        <input*/}
                {/*            type="file"*/}
                {/*            id="file-upload"*/}
                {/*            className="hidden"*/}
                {/*            accept=".pdf,.txt"*/}
                {/*            onChange={handleFileSelect}*/}
                {/*            disabled={!!reference}*/}
                {/*        />*/}
                {/*        <label htmlFor="file-upload" className="cursor-pointer">*/}
                {/*            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />*/}
                {/*            <p className="text-foreground font-medium mb-2">*/}
                {/*                {file ? file.name : "Перетащите файл сюда"}*/}
                {/*            </p>*/}
                {/*            <p className="text-sm text-muted-foreground">*/}
                {/*                {file ? "Файл готов к анализу" : "или нажмите для выбора (PDF, TXT)"}*/}
                {/*            </p>*/}
                {/*        </label>*/}
                {/*    </div>*/}
                {/*</div>*/}

                <Button
                    onClick={handleAnalyze}
                    disabled={isDisabled}
                    className="w-full"
                    size="lg"
                >
                    Проверить источники
                </Button>
            </div>
        </Card>
    );
};

export default InputSection;
