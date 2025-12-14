'use client';

import { Task } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EditTaskModal } from './EditTaskModal';
import { GripVertical, Pencil, Trash2 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useState } from 'react';
import React from 'react';

interface TaskCardProps {
    task: Task;
    isOverlay?: boolean;
    style?: React.CSSProperties;
    attributes?: any;
    listeners?: any;
    setNodeRef?: (node: HTMLElement | null) => void;
}

export function TaskCardContent({
    task,
    isOverlay,
    style,
    attributes,
    listeners,
    setNodeRef
}: TaskCardProps) {
    const deleteTask = useStore((state) => state.deleteTask);
    const [isEditOpen, setIsEditOpen] = useState(false);

    const priorityColors = {
        low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 hover:bg-blue-100',
        medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 hover:bg-yellow-100',
        high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 hover:bg-red-100',
    };

    return (
        <Card
            ref={setNodeRef}
            style={style}
            className={`group relative cursor-grab active:cursor-grabbing hover:shadow-md transition-all duration-300 rounded-xl ${isOverlay ? 'cursor-grabbing shadow-xl rotate-2 scale-105' : ''}`}
        >
            <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between space-y-0">
                <Badge variant="secondary" className={`${priorityColors[task.priority]} capitalize`}>
                    {task.priority}
                </Badge>
                <div {...attributes} {...listeners} className="text-muted-foreground hover:text-foreground cursor-grab">
                    <GripVertical size={16} />
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-2">
                <h3 className="font-semibold text-lg leading-tight mb-1">{task.title}</h3>
                {task.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{task.description}</p>
                )}
                <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                    <div className="flex gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsEditOpen(true)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 text-muted-foreground hover:text-foreground"
                        >
                            <Pencil size={14} />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteTask(task.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                            <Trash2 size={14} />
                        </Button>
                    </div>
                </div>
            </CardContent>
            {/* Only render Modal if it's not the overlay copy to avoid id conflicts and perf issues */}
            {!isOverlay && (
                <EditTaskModal task={task} open={isEditOpen} onOpenChange={setIsEditOpen} />
            )}
        </Card>
    );
}
