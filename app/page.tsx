import { KanbanBoard } from '@/components/KanbanBoard';
import { CreateTaskModal } from '@/components/CreateTaskModal';
import { ModeToggle } from '@/components/mode-toggle';
import { ClipboardList } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <ClipboardList size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Kanban Flow</h1>
        </div>
        <div className="flex items-center gap-4">
          <ModeToggle />
          <CreateTaskModal />
        </div>
      </header>

      {/* Board Area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-6">
        <div className="h-full min-w-fit">
          <KanbanBoard />
        </div>
      </div>
    </main>
  );
}
