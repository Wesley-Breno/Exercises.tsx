import type { TaskModel } from "./TaskModel";

export type TaskStateModel = {
    tasks: TaskModel[];
    secondsRemaining: number;
    formattedSecondsRemaining: string;
    activeTask: TaskModel | null;
    currentCycle: number; // 1 a 8
    config: {
        workTime: number; // Duração do tempo de trabalho em minutos
        shortBreakTime: number; // Duração do tempo de descanso curto em minutos
        longBreakTime: number; // Duração do tempo de descanso longo em minutos
    }
}