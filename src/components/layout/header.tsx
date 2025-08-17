import { FileText } from "lucide-react";

export function Header() {
  return (
    <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-20">
      <div className="container mx-auto flex items-center h-16 px-4">
        <FileText className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold ml-2 tracking-tight">ResumeRefiner</h1>
      </div>
    </header>
  );
}
