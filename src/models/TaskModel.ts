import type { TaskStateModel } from "./TaskStateModel";

export type TaskModel = {
    id: string;
    name: string;
    duration: number; // Duração em minutos
    startDate: number;
    completeDate: number | null; // Quando o timer chega ao final
    interruptdDate: number | null; // Quando a task é interrompida
    type: keyof TaskStateModel['config'];
}