import { create } from 'zustand';
import { Task, Status, Column } from '@/types';
import { persist } from 'zustand/middleware';

interface KanbanStore {
    tasks: Task[];
    columns: Column[];
    draggedTask: string | null; // ID of the dragged task
    addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    setDraggedTask: (id: string | null) => void;
    moveTask: (id: string, newStatus: Status) => void;
}

const defaultColumns: Column[] = [
    { id: 'todo', title: 'Todo' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'review', title: 'Review' },
    { id: 'done', title: 'Done' },
];

const initialTasks: Task[] = [
    {
        id: '1',
        title: 'Research Competitors',
        description: 'Analyze top 3 competitors in the market specifically focusing on their UI/UX patterns.',
        status: 'todo',
        priority: 'high',
        createdAt: new Date().toISOString()
    },
    {
        id: '2',
        title: 'Design System Draft',
        description: 'Create a basic design system with color palette, typography, and spacing variables.',
        status: 'in-progress',
        priority: 'medium',
        createdAt: new Date().toISOString()
    },
    {
        id: '3',
        title: 'Setup Project Repo',
        status: 'done',
        priority: 'low',
        createdAt: new Date().toISOString()
    },
    {
        id: '4',
        title: 'Implement Drag & Drop',
        description: 'Use dnd-kit to implement smooth drag and drop functionality for the kanban board.',
        status: 'review',
        priority: 'high',
        createdAt: new Date().toISOString()
    }
];

export const useStore = create<KanbanStore>()(
    persist(
        (set) => ({
            tasks: initialTasks,
            columns: defaultColumns,
            draggedTask: null,
            addTask: (task) =>
                set((state) => ({
                    tasks: [
                        ...state.tasks,
                        {
                            ...task,
                            id: crypto.randomUUID(),
                            createdAt: new Date().toISOString(),
                        },
                    ],
                })),
            updateTask: (id, updates) =>
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, ...updates } : task
                    ),
                })),
            deleteTask: (id) =>
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),
                })),
            setDraggedTask: (id) => set({ draggedTask: id }),
            moveTask: (id, newStatus) =>
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, status: newStatus } : task
                    ),
                })),
        }),
        {
            name: 'kanban-storage',
        }
    )
);
