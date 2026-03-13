import type { TaskModel } from "../../models/TaskModel";

export enum TaskActionTypes {
    START_TASK = 'START_TASK',
    INTERRUPT_TASK = 'INTERRUPT_TASK',
    RESET_STATE = 'RESET_STATE',
}

export type TaskActionsModelWithPayload = 
    | {
        type: TaskActionTypes.START_TASK;
        payload: TaskModel;
      } 
    | {
        type: TaskActionTypes.INTERRUPT_TASK;
        payload: TaskModel;
      };

export type TaskActionsWithoutPayload = {
    type: TaskActionTypes.RESET_STATE;
};

export type TaskActionModel = 
    | TaskActionsModelWithPayload
    | TaskActionsWithoutPayload;