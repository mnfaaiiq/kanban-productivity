'use client';

import { useStore } from '@/store/useStore';
import { Column as ColumnComponent } from './Column';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragOverEvent,
    DragEndEvent,
    defaultDropAnimationSideEffects,
    DropAnimation
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { TaskCard } from './TaskCard';
import { TaskCardContent } from './TaskCardContent';
import { Task, Status } from '@/types';
import { createPortal } from 'react-dom';
import { useState, useEffect } from 'react';

const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
        styles: {
            active: {
                opacity: '0.5',
            },
        },
    }),
};

export function KanbanBoard() {
    const { tasks, columns, draggedTask, setDraggedTask, moveTask, updateTask } = useStore();
    const [activeTask, setActiveTask] = useState<Task | null>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 5, // Prevent accidental drags
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const onDragStart = (event: DragStartEvent) => {
        const { active } = event;
        const task = tasks.find((t) => t.id === active.id);
        if (task) {
            setDraggedTask(task.id);
            setActiveTask(task);
        }
    };

    const onDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveTask = active.data.current?.type === 'Task';
        const isOverTask = over.data.current?.type === 'Task';

        if (!isActiveTask) return;

        // Implements dropping a Task over another Task
        if (isActiveTask && isOverTask) {
            const activeTask = tasks.find(t => t.id === activeId);
            const overTask = tasks.find(t => t.id === overId);

            if (activeTask && overTask && activeTask.status !== overTask.status) {
                moveTask(activeId as string, overTask.status);
            }
        }

        // Implements dropping a Task over a Column
        const isOverColumn = columns.some(col => col.id === overId);
        if (isActiveTask && isOverColumn) {
            const activeTask = tasks.find(t => t.id === activeId);
            if (activeTask && activeTask.status !== overId) {
                moveTask(activeId as string, overId as Status);
            }
        }
    };

    const onDragEnd = (event: DragEndEvent) => {
        setDraggedTask(null);
        setActiveTask(null);
    };

    if (!mounted) return null;

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDragEnd={onDragEnd}
        >
            <div className="flex flex-col md:flex-row gap-6 h-full overflow-x-auto pb-4 items-start">
                {columns.map((col) => (
                    <ColumnComponent
                        key={col.id}
                        column={col}
                        tasks={tasks.filter((t) => t.status === col.id)}
                    />
                ))}
            </div>

            {createPortal(
                <DragOverlay dropAnimation={dropAnimation}>
                    {activeTask ? (
                        <TaskCardContent task={activeTask} isOverlay />
                    ) : null}
                </DragOverlay>,
                document.body
            )}
        </DndContext>
    );
}
