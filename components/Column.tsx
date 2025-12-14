'use client';

import { Column as ColumnType, Task } from '@/types';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { TaskCard } from './TaskCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface ColumnProps {
    column: ColumnType;
    tasks: Task[];
}

export function Column({ column, tasks }: ColumnProps) {
    const { setNodeRef } = useDroppable({
        id: column.id,
    });

    return (
        <div className="flex flex-col w-80 shrink-0 h-full max-h-full">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-lg flex items-center gap-2">
                    {column.title}
                    <span className="bg-muted text-muted-foreground text-xs px-2 py-0.5 rounded-full">
                        {tasks.length}
                    </span>
                </h2>
            </div>

            <div
                ref={setNodeRef}
                className="flex-1 bg-muted/50 rounded-xl p-4 flex flex-col gap-4 overflow-y-auto min-h-[150px]"
            >
                <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                    {tasks.map((task) => (
                        <TaskCard key={task.id} task={task} />
                    ))}
                </SortableContext>
                {tasks.length === 0 && (
                    <div className="h-full flex items-center justify-center text-muted-foreground text-sm border-2 border-dashed border-muted rounded-lg opacity-50">
                        Drop here
                    </div>
                )}
            </div>
        </div>
    );
}
