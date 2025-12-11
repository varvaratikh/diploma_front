const Header = () => {
    return (
        <header className="w-full border-b border-border bg-card">
            <div className="container mx-auto px-6 py-8">
                <h1 className="text-4xl font-bold text-foreground mb-2">
                    Reference Checker
                </h1>
                <p className="text-muted-foreground text-lg">
                    Проверка достоверности библиографических источников
                </p>
            </div>
        </header>
    );
};

export default Header;
